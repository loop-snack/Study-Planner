const form = document.getElementById("task-form");
const taskName = document.getElementById("task-name");
const subject = document.getElementById("subject");
const deadline = document.getElementById("deadline");
const priority = document.getElementById("priority");

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];
let editId = null;

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function renderTasks() {
    const list = document.getElementById("task-list");
    const search = document.getElementById("search").value.toLowerCase();
    const status = document.getElementById("status-filter").value;
    const selectedPriority = document.getElementById("priority-filter").value;

    list.innerHTML = "";

    const filtered = tasks.filter(task =>
        (task.name.toLowerCase().includes(search) ||
         task.subject.toLowerCase().includes(search)) &&
        (status === "All" || task.status === status) &&
        (selectedPriority === "All" || task.priority === selectedPriority)
    );

    if (!filtered.length) {
        list.innerHTML = "<li>No tasks found.</li>";
    }

    filtered.forEach(task => {
        const li = document.createElement("li");
        const info = document.createElement("div");
        info.className = "task-info" + (task.status === "Completed" ? " done" : "");

        const title = document.createElement("strong");
        title.textContent = task.name;

        const details = document.createElement("small");
        details.textContent = task.subject + " | Due: " + task.deadline;

        const level = document.createElement("small");
        level.className = "priority " + task.priority.toLowerCase();
        level.textContent = task.priority + " Priority | " + task.status;

        info.append(title, details, level);

        const actions = document.createElement("div");
        actions.className = "actions";

        const toggle = document.createElement("button");
        toggle.className = "complete";
        toggle.textContent = task.status === "Completed" ? "Undo" : "Complete";
        toggle.onclick = () => toggleTask(task.id);

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.onclick = () => editTask(task.id);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete";
        remove.onclick = () => deleteTask(task.id);

        actions.append(toggle, edit, remove);
        li.append(info, actions);
        list.appendChild(li);
    });

    const completed = tasks.filter(task => task.status === "Completed").length;
    document.getElementById("total").textContent = tasks.length;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent = tasks.length - completed;
    document.getElementById("progress").textContent =
        tasks.length ? Math.round(completed / tasks.length * 100) + "%" : "0%";
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const task = {
        id: editId || Date.now(),
        name: taskName.value.trim(),
        subject: subject.value.trim(),
        deadline: deadline.value,
        priority: priority.value,
        status: "Pending"
    };

    if (editId) {
        tasks = tasks.map(item => item.id === editId
            ? {...item, ...task, status: item.status}
            : item);
        editId = null;
        document.getElementById("submit-btn").textContent = "Add Task";
    } else {
        tasks.push(task);
    }

    saveTasks();
    form.reset();
    renderTasks();
});

function toggleTask(id) {
    tasks = tasks.map(task => task.id === id
        ? {...task, status: task.status === "Completed" ? "Pending" : "Completed"}
        : task);
    saveTasks();
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(item => item.id === id);
    taskName.value = task.name;
    subject.value = task.subject;
    deadline.value = task.deadline;
    priority.value = task.priority;
    editId = id;
    document.getElementById("submit-btn").textContent = "Update Task";
    form.scrollIntoView({behavior: "smooth"});
}

function deleteTask(id) {
    if (!confirm("Delete this task?")) return;
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

document.getElementById("search").addEventListener("input", renderTasks);
document.getElementById("status-filter").addEventListener("change", renderTasks);
document.getElementById("priority-filter").addEventListener("change", renderTasks);

renderTasks();

// Export study tasks to CSV
document.getElementById("export-btn").addEventListener("click", () => {
    if (!tasks.length) {
        alert("No tasks available to export!");
        return;
    }

    const headers = ["Task", "Subject", "Deadline", "Priority", "Status"];

    const rows = tasks.map(task => [
        task.name,
        task.subject,
        task.deadline,
        task.priority,
        task.status
    ]);

    const csv = [headers, ...rows]
        .map(row => row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(","))
        .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "study-tasks.csv";
    link.click();

    URL.revokeObjectURL(url);
});

// Check whether a study task is overdue
function isTaskOverdue(task) {
    if (!task.deadline || task.completed) return false;
    return new Date(task.deadline) < new Date().setHours(0,0,0,0);
}

// Calculate study task completion percentage
function getCompletionPercentage() {
    if (!tasks.length) return 0;
    const completed = tasks.filter(t => t.completed).length;
    return Math.round(completed / tasks.length * 100);
}

// Calculate study task completion percentage
function getCompletionPercentage() {
    if (!tasks.length) return 0;
    const completed = tasks.filter(t => t.completed).length;
    return Math.round(completed / tasks.length * 100);
}
