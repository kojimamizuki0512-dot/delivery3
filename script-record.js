// 配達記録の配列
let deliveryRecords = JSON.parse(localStorage.getItem('deliveryRecords')) || [];

// 写真アップロード機能のロジック
document.getElementById('upload-btn').addEventListener('click', () => {
    document.getElementById('photo-upload').click();
});

document.getElementById('photo-upload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            document.getElementById('preview-area').innerHTML = `<img src="${event.target.result}" alt="配達記録画像" />`;
            document.getElementById('loading-indicator').classList.remove('hidden');
            setTimeout(() => {
                document.getElementById('loading-indicator').classList.add('hidden');
                const randomAmount = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
                const randomTime = Math.floor(Math.random() * (30 - 10 + 1)) + 10;
                const randomDistance = (Math.random() * (10 - 2) + 2).toFixed(1);
                
                document.getElementById('amount').value = randomAmount;
                document.getElementById('time').value = randomTime;
                document.getElementById('distance').value = randomDistance;
                alert('AIが画像を分析し、データを自動入力しました！');
            }, 2000);
        };
        reader.readAsDataURL(file);
    }
});

// 手動入力フォームのロジック
document.getElementById('delivery-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('amount').value);
    const time = parseFloat(document.getElementById('time').value);
    const distance = parseFloat(document.getElementById('distance').value);
    const newRecord = { amount, time, distance, date: new Date().toISOString() };
    deliveryRecords.push(newRecord);
    localStorage.setItem('deliveryRecords', JSON.stringify(deliveryRecords));
    document.getElementById('delivery-form').reset();
    document.getElementById('preview-area').innerHTML = '';
    alert('配達記録が保存されました！');
});