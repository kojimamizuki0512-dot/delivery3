// マップ機能の初期化
let map = L.map('map-container').setView([35.681236, 139.767125], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

const demandAreas = [
    { name: '新宿', latlng: [35.69, 139.70], demand: '高', color: 'red' },
    { name: '渋谷', latlng: [35.66, 139.70], demand: '高', color: 'red' },
    { name: '池袋', latlng: [35.73, 139.71], demand: '中', color: 'orange' },
    { name: '品川', latlng: [35.62, 139.73], demand: '低', color: 'blue' },
];

demandAreas.forEach(area => {
    L.circleMarker(area.latlng, {
        radius: 20,
        color: 'white',
        fillColor: area.color,
        fillOpacity: 0.5,
        weight: 1
    }).bindTooltip(`需要: ${area.demand} (${area.name})`).addTo(map);
});

// 最適ルート提案のデモ
document.getElementById('show-route-btn').addEventListener('click', () => {
    const result = document.getElementById('route-result');
    result.innerHTML = `
        <p><strong>最適ルート計算中...</strong></p>
        <p><strong>提案ルート：</strong></p>
        <p>1. 渋谷（ピックアップ） → 2. 新宿（ドロップオフ） → 3. 原宿（ピックアップ） → 4. 表参道（ドロップオフ）</p>
        <p><strong>推定所要時間：</strong> 35分 (通常より10分短縮)</p>
    `;
});