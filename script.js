(() => {
  const todoInput = document.getElementById('todoInput');
  const addBtn = document.getElementById('addBtn');
  const todoList = document.getElementById('todoList');
  const doneCount = document.getElementById('doneCount');
  const pendingCount = document.getElementById('pendingCount');
  const totalCount = document.getElementById('totalCount');
  const tabs = Array.from(document.querySelectorAll('.tab'));

  let tasks = [
    { id: 1, text: 'jabir chuthiya', done: false }
  ];
  let filter = 'all';

  function render() {
    // filter
    const filtered = tasks.filter(t => {
      if (filter === 'active') return !t.done;
      if (filter === 'completed') return t.done;
      return true;
    });

    todoList.innerHTML = '';
    filtered.forEach(t => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (t.done ? ' completed' : '');
      li.dataset.id = t.id;

      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = t.done;
      chk.addEventListener('change', () => {
        t.done = chk.checked;
        updateCounts();
        render();
      });

      const span = document.createElement('div');
      span.className = 'title';
      span.textContent = t.text;

      const controls = document.createElement('div');
      controls.className = 'controls';

      const edit = document.createElement('button');
      edit.className = 'btn-ghost';
      edit.textContent = 'Edit';
      edit.addEventListener('click', () => {
        const val = prompt('Edit task', t.text);
        if (val != null) { t.text = val.trim(); render(); }
      });

      const del = document.createElement('button');
      del.className = 'btn-ghost delete';
      del.textContent = 'Delete';
      del.addEventListener('click', () => {
        tasks = tasks.filter(x => x.id !== t.id);
        updateCounts();
        render();
      });

      controls.appendChild(edit);
      controls.appendChild(del);

      li.appendChild(chk);
      li.appendChild(span);
      li.appendChild(controls);

      todoList.appendChild(li);
    });
  }

  function updateCounts() {
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;
    const pending = total - done;
    doneCount.textContent = done;
    pendingCount.textContent = pending;
    totalCount.textContent = total;
  }

  addBtn.addEventListener('click', () => {
    const val = todoInput.value.trim();
    if (!val) return;
    tasks.push({ id: Date.now(), text: val, done: false });
    todoInput.value = '';
    updateCounts();
    render();
  });

  tabs.forEach(t => t.addEventListener('click', (e) => {
    tabs.forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    filter = t.dataset.filter;
    render();
  }));

  // initial
  updateCounts();
  render();
})();
