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

// ===== 2. State & Storage =====
const STORAGE_KEY = 'todo-app-tasks';
let todos = loadTodos(); // Loads saved todos right away!
let currentFilter = 'all'; // 'all', 'active' or 'completed'

function getVisibleTodos() {
    if (currentFilter === 'active') {
        return todos.filter((todo) => !todo.completed);
    }

    if (currentFilter === 'completed') {
        return todos.filter((todo) => todo.completed);
    }

    return todos;
}

function loadTodos() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return [];
    try {
        return JSON.parse(saved);
    } catch (error) {
        console.error('Saved data was damaged, starting fresh.', error);
        return [];
    }
}

function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}


function update() {
    saveTodos();
    render();
}

// ===== 3. Functions =====
function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    update();
}

function render() {
    list.innerHTML = '';

    const visibleTodos = getVisibleTodos();

    visibleTodos.forEach((todo) => {
        // Create the elements
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.dataset.id = todo.id;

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
            li.classList.add('completed');
        }

        li.append(checkbox, span, deleteButton);
        list.appendChild(li);
    })

    //  Counter

    const remaining = todos.filter((todo) => !todo.completed).length;
    const word = remaining === 1 ? 'task' : 'tasks';
    countText.textContent = `${remaining} ${word} left`

    // If empty logic
    emptyMessage.classList.toggle('hidden', visibleTodos.length > 0);


    // Clear button
    const hasCompleted = todos.some((todo) => todo.completed);
    clearButton.classList.toggle('hidden', !hasCompleted);
}



// ===== 5. Start the app =====
render();

list.addEventListener('click', (event) => {
    console.log('You clicked:', event.target);
});

function toggleTodo(id) {
    const todo = todos.find((todo) => todo.id === id);
    if (!todo) return;

    todo.completed = !todo.completed;
    update();
}


function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);

    update();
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



const data = [{ id: 1, text: 'Buy Milk', completed: false }];
const asText = JSON.stringify(data);// array → string

console.log(asText);


const backAgain = JSON.parse(asText); // String -> array
console.log(backAgain[0].text); // 'Buy milk'


filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        currentFilter = button.dataset.filter;
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        render();
    });
});


function clearCompleted() {
    todos = todos.filter((todo) => !todo.completed);
    update();
}

clearButton.addEventListener('click', clearCompleted);