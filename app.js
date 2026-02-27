function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>
        <div class="buttons">
            <button class="complete-btn" onclick="completeTask(this)">✔</button>
            <button class="delete-btn" onclick="deleteTask(this)">✖</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function completeTask(btn) {
    btn.parentElement.parentElement.classList.toggle("completed");
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}