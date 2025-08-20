document.addEventListener('DOMContentLoaded', function () {

    const inputBox = document.getElementById('inputBox');
    const addBtn = document.getElementById('addBtn');
    const todoList = document.getElementById('todoList');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    function renderTodos() {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const listItem = document.createElement('li');
            listItem.className = 'list-group-item d-flex justify-content-between align-items-center';

            // Create span for text
            const taskText = document.createElement('span');
            taskText.textContent = todo.text;
            if (todo.completed) {
                taskText.classList.add('completed');
            }

            // Toggle complete when clicking on text
            taskText.addEventListener('click', () => {
                toggleTodoComplete(index);
            });

            // Create delete button
            const deleteButton = document.createElement('button');
            deleteButton.className = 'btn btn-danger btn-sm';
            deleteButton.textContent = 'Delete';

            deleteButton.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent toggling when deleting
                deleteTodo(index);
            });

            listItem.appendChild(taskText);
            listItem.appendChild(deleteButton);
            todoList.appendChild(listItem);
        });
    }

    function deleteTodo(index) {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    }

    function toggleTodoComplete(index) {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    }

    function addTodo() {
        let taskText = inputBox.value.trim();
        if (taskText === "") return;
        todos.push({ text: taskText, completed: false });
        inputBox.value = '';
        saveTodos();
        renderTodos();
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    addBtn.addEventListener('click', addTodo);

    inputBox.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTodo();
        }
    });

    // Render on page load
    renderTodos();
});
