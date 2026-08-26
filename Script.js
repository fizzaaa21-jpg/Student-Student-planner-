let tasks = [];

function addTask() {

    let subject = document.getElementById("subject").value;
    let taskName = document.getElementById("task").value;
    let date = document.getElementById("date").value;
    let priority = document.getElementById("priority").value;

    if (subject === "" || taskName === "" || date === "") {
        alert("Please fill all the fields.");
        return;
    }

    let newTask = {
        subject: subject,
        task: taskName,
        date: date,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);

    document.getElementById("subject").value = "";
    document.getElementById("task").value = "";
    document.getElementById("date").value = "";

    displayTasks();
}

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = '<p class="empty">No tasks added yet.</p>';
        updateProgress();
        return;
    }

    tasks.forEach(function(item, index) {

        let taskDiv = document.createElement("div");

        taskDiv.className = "task";

        if (item.completed) {
            taskDiv.classList.add("completed");
        }

        taskDiv.innerHTML = `
            <strong>${item.subject}</strong>
            <p>${item.task}</p>
            <p>📅 ${item.date}</p>
            <p>⭐ ${item.priority} Priority</p>

            <button class="complete" onclick="completeTask(${index})">
                ${item.completed ? "Undo" : "Complete"}
            </button>

            <button class="delete" onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(taskDiv);
    });

    updateProgress();
}

function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}

function updateProgress() {

    let total = tasks.length;

    if (total === 0) {
        document.getElementById("progress").innerText = "0% Completed";
        document.getElementById("progressFill").style.width = "0%";
        return;
    }

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let percentage = Math.round((completed / total) * 100);

    document.getElementById("progress").innerText =
        percentage + "% Completed";

    document.getElementById("progressFill").style.width =
        percentage + "%";
}
