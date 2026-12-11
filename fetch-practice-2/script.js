// jsonファイルを取得
fetch("data.json")
    .then((response) => {
        return response.json();
    })
    .then((data) =>{
        console.log(data);
        console.log(data.name);
        console.log(data.price);
    });