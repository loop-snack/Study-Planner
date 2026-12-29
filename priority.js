function getPriorityTasks(tasks) {
    const rank = { high: 1, medium: 2, low: 3 };

    return [...tasks].sort((a, b) =>
        (rank[(a.priority || "low").toLowerCase()] || 4) -
        (rank[(b.priority || "low").toLowerCase()] || 4)
    );
}

function getHighPriorityPendingTasks(tasks) {
    return tasks.filter(task =>
        !task.completed &&
        String(task.priority || "").toLowerCase() === "high"
    );
}

if (typeof window !== "undefined") {
    window.getPriorityTasks = getPriorityTasks;
    window.getHighPriorityPendingTasks = getHighPriorityPendingTasks;
}
