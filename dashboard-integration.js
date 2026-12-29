function refreshStudyDashboard() {
    const tasks = window.StudyStorage
        ? window.StudyStorage.getAll()
        : [];

    const data = window.buildStudyDashboard
        ? window.buildStudyDashboard(tasks)
        : { total: tasks.length, completed: 0, pending: tasks.length, percentage: 0 };

    const total = document.getElementById("total");
    const completed = document.getElementById("completed");
    const pending = document.getElementById("pending");
    const progress = document.getElementById("progress");

    if (total) total.textContent = data.total;
    if (completed) completed.textContent = data.completed;
    if (pending) pending.textContent = data.pending;
    if (progress) progress.textContent = data.percentage + "%";

    return data;
}

if (typeof window !== "undefined") {
    window.refreshStudyDashboard = refreshStudyDashboard;
}
