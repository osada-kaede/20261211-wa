// HTML要素を取得
const loadButton = document.querySelector("#load-button");
const status = document.querySelector("#status");
const result = document.querySelector("#result");

// ボタンのクリックイベント
loadButton.addEventListener("click", () => {
    // 非同期関数を実行
    getData();
});

// 非同期関数を定義
async function getData() {
    try {
        // 読み込み中の表示
        status.textContent = "読み込み中...";
        result.textContent = "";

        // JSONファイルを取得
        const response = await fetch("data.json");

        // HTTPステータスを確認
        if (!response.ok) {
            throw new Error(`HTTPエラー：${response.status}`);
        }

        // JSONデータに変換
        const data = await response.json();
        result.innerHTML = `
            <h2>${data.name}</h2>
            <p>価格：${data.price.toLocaleString()}円</p>
            <p>カテゴリ：${data.category}</p>
            <p>在庫数：${data.stock}個</p>
        `;

        // 取得成功の表示
        status.textContent = "データを取得しました";
    } catch (error) {
        // エラー内容を表示
        status.textContent = "データの取得に失敗しました。";
        result.textContent = error.message;

    } finally {
        // ボタンを再度操作可能にする
        loadButton.disabled = false;
    }
}