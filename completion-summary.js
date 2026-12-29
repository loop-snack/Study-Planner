function getStudyCompletionSummary(tasks) {
    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;

    return {
        completed,
        pending,
        total: tasks.length,
        message: `${completed} completed, ${pending} remaining`
    };
}

if (typeof window !== "undefined") {
    window.getStudyCompletionSummary = getStudyCompletionSummary;
}
