const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const count = document.getElementById('task-count');

let tasks = [];

function render() {
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const span = document.createElement('span');
    span.textContent = task.title;
    span.addEventListener('click', () => toggleTask(index));

    const remove = document.createElement('button');
    remove.className = 'remove-btn';
    remove.textContent = '删除';
    remove.addEventListener('click', () => removeTask(index));

    li.appendChild(span);
    li.appendChild(remove);
    list.appendChild(li);
  });

  count.textContent = `共 ${tasks.length} 项任务`;
}

function addTask(title) {
  tasks.push({ title, done: false });
  render();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  render();
}

function removeTask(index) {
  tasks.splice(index, 1);
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (title) {
    addTask(title);
    input.value = '';
  }
});

render();
