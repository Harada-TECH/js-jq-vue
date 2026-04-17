$(document).ready(function () {
  // 1. $記法で要素を取得し、クリックイベントを設定
  $("#increment-btn").on("click", function () {
    // 2. 現在の値を取得して計算
    let count = parseInt($("#count").text()) + 1;
    // 3. テキストを書き換える
    $("#count").text(count);
  });
});
