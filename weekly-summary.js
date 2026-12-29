function getWeeklyStudySummary(tasks, startDate = new Date()) {
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - start.getDay());

    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    const weeklyTasks = tasks.filter(task => {
        const date = new Date(task.date || task.createdAt);
        return !Number.isNaN(date.getTime()) && date >= start && date < end;
    });

    const completed = weeklyTasks.filter(task => task.completed).length;

    return {
        total: weeklyTasks.length,
        completed,
        pending: weeklyTasks.length - completed,
        completionRate: weeklyTasks.length
            ? Math.round(completed / weeklyTasks.length * 100)
            : 0
    };
}

if (typeof window !== "undefined") {
    window.getWeeklyStudySummary = getWeeklyStudySummary;
}
