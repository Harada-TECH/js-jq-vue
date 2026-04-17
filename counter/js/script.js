// 1. HTML要素を取得する
const countDisplay = document.getElementById("count");
const btn = document.getElementById("increment-btn");

let count = 0;

// 2. イベントリスナーを登録する
btn.addEventListener("click", () => {
  // 3. データを更新する
  count++;
  // 4. 表示（DOM）を直接書き換える
  countDisplay.textContent = count;
});
