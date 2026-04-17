const { createApp, ref } = Vue;

createApp({
  setup() {
    // 1. データを「状態」として定義
    const count = ref(0);

    // 2. データを更新する関数
    const increment = () => {
      count.value++;
    };

    // テンプレートに公開
    return { count, increment };
  },
}).mount("#app");
