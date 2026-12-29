function calculateStudyProgress(tasks) {
    if (!tasks.length) return 0;

    const completed = tasks.filter(task => task.completed).length;
    return Math.round((completed / tasks.length) * 100);
}

function getPendingTasks(tasks) {
    return tasks.filter(task => !task.completed);
}

function getCompletedTasks(tasks) {
    return tasks.filter(task => task.completed);
}

function getTotalStudyHours(sessions) {
    return sessions.reduce((total, session) => total + session.hours, 0);
}

function getTasksBySubject(tasks, subject) {
    return tasks.filter(task =>
        task.subject.toLowerCase() === subject.toLowerCase()
    );
}

function getTaskStatistics(tasks) {
    return {
        total: tasks.length,
        completed: getCompletedTasks(tasks).length,
        pending: getPendingTasks(tasks).length,
        progress: calculateStudyProgress(tasks)
    };
}
