const deliveryRecords = JSON.parse(localStorage.getItem('deliveryRecords')) || [];

function updateDashboard() {
    if (deliveryRecords.length === 0) {
        document.getElementById('total-amount').textContent = '0 円';
        document.getElementById('average-hourly-rate').textContent = '0 円';
        document.getElementById('average-price-per-delivery').textContent = '0 円';
        document.getElementById('average-price-per-km').textContent = '0 円';
        document.getElementById('ai-advice').textContent = 'データを記録すると、AIがあなただけの効率アップ術を提案します。';
        return;
    }
    
    const totalAmount = deliveryRecords.reduce((sum, record) => sum + record.amount, 0);
    const totalTime = deliveryRecords.reduce((sum, record) => sum + record.time, 0);
    const totalDistance = deliveryRecords.reduce((sum, record) => sum + record.distance, 0);
    
    const averageHourlyRate = (totalAmount / (totalTime / 60)).toFixed(0);
    const averagePricePerDelivery = (totalAmount / deliveryRecords.length).toFixed(0);
    const averagePricePerKm = (totalAmount / totalDistance).toFixed(1);
    
    document.getElementById('total-amount').textContent = `${totalAmount.toLocaleString()} 円`;
    document.getElementById('average-hourly-rate').textContent = `${averageHourlyRate.toLocaleString()} 円`;
    document.getElementById('average-price-per-delivery').textContent = `${averagePricePerDelivery.toLocaleString()} 円`;
    document.getElementById('average-price-per-km').textContent = `${averagePricePerKm.toLocaleString()} 円`;
    
    updateChart(deliveryRecords);
    updateAdvice(deliveryRecords);
}

function updateChart(records) {
    const ctx = document.getElementById('efficiency-chart').getContext('2d');
    const labels = records.map((_, i) => `配達${i + 1}`);
    const data = records.map(record => record.amount / (record.time / 60));
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '時給推移',
                data: data,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '時給 (円)'
                    }
                }
            }
        }
    });
}

function updateAdvice(records) {
    const hourlyRates = records.map(record => record.amount / (record.time / 60));
    const averageRate = hourlyRates.reduce((sum, rate) => sum + rate, 0) / hourlyRates.length;
    let advice = '素晴らしい稼働です！この調子で頑張りましょう。';
    if (averageRate < 1500) {
        advice = '現在の時給は少し低めです。注文の多いエリアへ移動するか、一度に複数の配達を請け負うことを検討しましょう。';
    } else if (averageRate > 2500) {
        advice = '時給2,500円超え！素晴らしい効率です。この稼働の仕方を継続しましょう。';
    }
    document.getElementById('ai-advice').textContent = advice;
}

updateDashboard();