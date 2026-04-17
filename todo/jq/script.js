$(document).ready(function () {
  let todos = [];

  function render() {
    const $list = $('#todo-list');
    $list.empty();

    todos.forEach((todo, index) => {
      const li = $(`<li>${todo} <button class="del-btn" data-index="${index}">削除</button></li>`);
      $list.append(li);
    });

    $('#todo-count').text(`残り: ${todos.length}件`);
  }

  $('#add-btn').on('click', function () {
    const val = $('#todo-input').val().trim();
    if (val) {
      todos.push(val);
      $('#todo-input').val('');
      render();
    }
  });

  $('#todo-list').on('click', '.del-btn', function () {
    const index = $(this).data('index');
    todos.splice(index, 1);
    render();
  });
});
