const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const todos = ref([]);
    const newItem = ref('');

    const addTodo = () => {
      if (!newItem.value.trim()) return;
      todos.value.push(newItem.value);
      newItem.value = '';
    };

    const removeTodo = (index) => {
      todos.value.splice(index, 1);
    };

    const todoCount = computed(() => todos.value.length);

    return {
      todos,
      newItem,
      addTodo,
      removeTodo,
      todoCount
    };
  }
}).mount('#app');
