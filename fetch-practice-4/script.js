// 非同期関数を定義
async function getData() {
    try {
        // JSONファイルを取得
        const response = await fetch("data.json");

        // HTTPステータスを確認
        if (!response.ok) {
            // throw new Error("データの取得に失敗しました");
            throw new Error(`HTTPエラー：${response.status}`);

        }
        // JSONデータに変換
        const data = await response.json();

        // 取得したデータを確認
        console.log(data);
        console.log(data.name);
    } catch (error) {
        // エラー内容を表示
        console.log(error.message);
    }
}

// 非同期関数を実行
getData();