function calculateDailyProgress(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    return {
        total,
        completed,
        percentage: total === 0 ? 0 : Math.round(completed / total * 100)
    };
}

if (typeof window !== "undefined") {
    window.calculateDailyProgress = calculateDailyProgress;
}
