// テキストファイルを取得
fetch("data.txt")
    .then((response)=>{
        return response.text();
    })
    .then((data)=>{
        console.log(data);
    });