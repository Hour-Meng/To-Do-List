// ===== 1. Select elements =====
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const errorMessage = document.querySelector('#error-message');
const list = document.querySelector('#todo-list');
const emptyMessage = document.querySelector('#empty-message');
const countText = document.querySelector('#todo-count');
const clearButton = document.querySelector('#clear-completed');
const filterButtons = document.querySelectorAll('.filter-btn');

console.log(form, input, filterButtons)

// ===== Events =====
form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log('Form submitted! Input says: ', input.value);
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        errorMessage.textContent = 'Please type a task first.';
        return;
    }
    else if (text.length > 100) {
        error.textContent = 'Input is way too long.';
        return;
    }


    errorMessage.textContent = '';
    addTodo(text);

    input.value = '';
    input.focus();
});

// Listen to user input
input.addEventListener('input', (event) => {
    event.preventDefault();

    const text = input.value.trim();

    if (text !== "") {
        errorMessage.textContent = '';
        return;
    }
})

// ===== 2. State =====
let todos = [];

// ===== 3. Functions =====
function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    render();
}

function render() {
    list.innerHTML = '';

    todos.forEach((todo) => {
        // Create the elements
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.dataset.id = 'todo-id';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'toggle';
        checkbox.checked = todo.completed;
        checkbox.setAttribute('aria-label', `Mark "${todo.text}" as done`);

        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.text;

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Delete';

        if (todo.completed) {
            li.classList.add('Completed');
        }

        li.append(checkbox, span, deleteButton);
        list.appendChild(li);
    })
}



// ===== 5. Start the app =====
render();

list.addEventListener('click', (event) => {
    console.log('You clicked:', event.target);
});

function toggleTodo(id) {
    const todo = todos.find((todo) => todo.id === id)

    todo.completed = !todo.completed;
    render();
}


function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);

    render();
}

list.addEventListener('click', (event) => {
    const li = event.target.closest('.todo-item');

    if (!li) return;

    const id = Number(li.dataset.id);

    if (event.target.classList.contains('toggle')) {
        toggleTodo(id);
    }

    else if (event.target.classList.contains('delete-btn')) {
        deleteTodo(id);
    }
});

