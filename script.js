// リスナーの連打を想定したフロントエンドのロジック
document.addEventListener('DOMContentLoaded', () => {
    const counterElement = document.getElementById('counter');
    const boostButton = document.getElementById('boostBtn');
    
    let count = 0;

    boostButton.addEventListener('click', () => {
        count++;
        counterElement.innerText = count;

        // オーディション動画用の演出：100に達したらコンソールや画面に変化を起こす
        if (count === 100) {
            counterElement.style.color = '#50fa7b'; // 緑色に変化（目標達成）
            alert('【オーディション用デモ】目標値100に到達。配信画面へAPI経由でトリガーを発火します。');
        }
    });
});
