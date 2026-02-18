const input = document.querySelector('.inp');
const button = document.querySelector('.btn');
const tasks = document.querySelector('.tasks');

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ================== SAVE TO LOCALSTORAGE ==================
function saveToLocal() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// ================== CREATE TASK UI ==================
function createTaskElement(todo, index) {
    let taskDiv = document.createElement('div');
    taskDiv.classList.add('task');

    let msgDiv = document.createElement('div');

    let msgInput = document.createElement('input');
    msgInput.type = 'checkbox';
    msgInput.checked = todo.completed;

    msgInput.addEventListener("change", () => {
        todos[index].completed = msgInput.checked;
        saveToLocal();
    });

    let msgSpan = document.createElement('input');
    msgSpan.value = todo.text;
    msgSpan.setAttribute("readOnly", true);

    msgDiv.appendChild(msgInput);
    msgDiv.appendChild(msgSpan);

    let btnDiv = document.createElement('div');

    let editBtn = document.createElement('button');
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", () => {
        if (editBtn.textContent === "Edit") {
            editBtn.textContent = "Save";
            msgSpan.removeAttribute("readOnly");
            msgSpan.focus();
        } else {
            editBtn.textContent = "Edit";
            msgSpan.setAttribute("readOnly", true);
            todos[index].text = msgSpan.value;
            saveToLocal();
        }
    });

    let delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';

    delBtn.addEventListener("click", () => {
        todos.splice(index, 1);
        saveToLocal();
        renderTasks();
    });

    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(delBtn);

    taskDiv.appendChild(msgDiv);
    taskDiv.appendChild(btnDiv);

    return taskDiv;
}

// ================== RENDER ALL TASKS ==================
function renderTasks() {
    tasks.innerHTML = "";
    todos.forEach((todo, index) => {
        const taskElement = createTaskElement(todo, index);
        tasks.appendChild(taskElement);
    });
}

// ================== ADD TASK ==================
button.addEventListener('click', () => {
    let inpVal = input.value.trim();

    if (inpVal === "") return;

    const newTodo = {
        text: inpVal,
        completed: false
    };

    todos.push(newTodo);
    saveToLocal();
    renderTasks();

    input.value = "";
    input.focus();
});

// ================== LOAD ON PAGE REFRESH ==================
renderTasks();
