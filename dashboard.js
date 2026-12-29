function buildStudyDashboard(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    return {
        total,
        completed,
        pending,
        percentage: total ? Math.round(completed / total * 100) : 0
    };
}

function getStudyDashboardMessage(tasks) {
    const data = buildStudyDashboard(tasks);

    if (!data.total) return "Start by adding your first study task.";
    if (!data.pending) return "Amazing! All study tasks are completed.";
    return `${data.completed} of ${data.total} tasks completed.`;
}

if (typeof window !== "undefined") {
    window.buildStudyDashboard = buildStudyDashboard;
    window.getStudyDashboardMessage = getStudyDashboardMessage;
}
