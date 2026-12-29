function exportTasksToCSV(tasks) {
    const headers = ["ID", "Title", "Subject", "Deadline", "Completed"];

    const rows = tasks.map(task => [
        task.id ?? "",
        task.title ?? "",
        task.subject ?? "",
        task.deadline ?? "",
        task.completed ? "Yes" : "No"
    ]);

    const escape = value =>
        '"' + String(value).replace(/"/g, '""') + '"';

    return [headers, ...rows]
        .map(row => row.map(escape).join(","))
        .join("\n");
}

function downloadStudyTasks(tasks) {
    const blob = new Blob([exportTasksToCSV(tasks)], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "study-tasks.csv";
    link.click();
    URL.revokeObjectURL(url);
}

if (typeof window !== "undefined") {
    window.exportTasksToCSV = exportTasksToCSV;
    window.downloadStudyTasks = downloadStudyTasks;
}
