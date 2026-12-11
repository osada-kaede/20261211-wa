// 非同期関数を定義
async function getData() {

    // JSONファイルを取得
    const response = await fetch("data.json");

    // JSONデータをJavaScriptのオブジェクトに変換
    const data = await response.json();

    // 取得したデータを確認
    console.log(data);
    console.log(data.name);
    console.log(data.price);
}

// 非同期関数を実行
getData()