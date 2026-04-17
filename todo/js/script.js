let todos = [];

const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const countDisplay = document.getElementById('todo-count');

function render() {
  list.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.textContent = todo;

    const delBtn = document.createElement('button');
    delBtn.textContent = '削除';
    delBtn.onclick = () => removeTodo(index);

    li.appendChild(delBtn);
    list.appendChild(li);
  });

  countDisplay.textContent = `残り: ${todos.length}件`;
}

function addTodo() {
  const val = input.value.trim();
  if (!val) return;
  todos.push(val);
  input.value = '';
  render();
}

function removeTodo(index) {
  todos.splice(index, 1);
  render();
}

addBtn.addEventListener('click', addTodo);
