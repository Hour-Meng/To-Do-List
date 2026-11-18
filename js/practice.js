const appName = 'My todo list';
let taskCount = 0;
taskCount += 1;
console.log(appName, taskCount)

const name = "HourMeng";
const count = 3;
console.log(`Hello ${name}, you have ${count} tasks.`);
console.log(' Buy Milk '.trim()); // Buy Milk
console.log('Buy Milk'.length) // 8

const text = '';
if (text === '') {
    console.log('Task is empty');
}
else if (text.length > 100) {
    console.log('Task is way too long!');
}
else {
    console.log('Task is fine');
}


const task = {
    id: 1,
    text: 'Finish portfolio page',
    completed: false
};

console.log(task.text)      // read a property
task.completed = true       // change a property
console.log(task);


const tasks = [
    { id: 1, text: 'Finished portfolio page', completed: true },
    { id: 2, text: 'Learn Javascript', completed: false },
]

console.log(tasks.length) // 2
console.log(tasks[0].text) // Finished portfolio page
tasks.push({ id: 3, text: 'Practice Git', completed: false }); // append at end

// Function declaration
function greet(name) {
    return `Hello, ${name}`;
}

// Arrow function: a shorter way to write a function

const greetV2 = (name) => `Hello, ${name}`;

console.log(greet('HourMeng'));
console.log(greetV2('HourMeng'));

// loop it
tasks.forEach((task) => {
    console.log(task.text);
})

// filter

const notDone = tasks.filter((task) => task.completed === false);

//find

const taskTwo = tasks.find((task) => task.id === 2);

console.log(notDone.length, taskTwo.task)