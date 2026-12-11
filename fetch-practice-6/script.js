// HTML要素を取得
const loadButton = document.querySelector("#load-button");
const status = document.querySelector("#status");
const result = document.querySelector("#result");

// ボタンのクリックイベント
loadButton.addEventListener("click", () => {
  getData();
});

// 非同期関数を定義
async function getData() {

  try {
    // 読み込み中の表示
    status.textContent = "読み込み中...";
    result.textContent = "";

    // 投稿データとユーザー情報を取得
    const responses = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/posts?_limit=5"),
      fetch("https://jsonplaceholder.typicode.com/users")
    ]);

    // HTTPステータスを確認
    responses.forEach((response) => {
      if (!response.ok) {
        throw new Error(`HTTPエラー：${response.status}`);
      }
    });

    // JSONデータに変換
    const posts = await responses[0].json();
    const users = await responses[1].json();

    // 投稿一覧を表示
    posts.forEach((post) => {

      // 投稿者を検索
      const user = users.find((user) => {
        return user.id === post.userId;
      });

      // 投稿情報をHTMLに追加
      result.innerHTML += `
        <article class="post">
          <h2>${post.title}</h2>
          <p>${post.body}</p>
          <p class="author">投稿者：${user.name}</p>
        </article>
      `;
    });

    // 取得成功の表示
    status.textContent = "データを取得しました。";

  } catch (error) {
    // エラー内容を表示
    status.textContent = "データの取得に失敗しました。";
    result.textContent = error.message;

  } finally {
    // ボタンを操作可能にする
    loadButton.disabled = false;
  }
}