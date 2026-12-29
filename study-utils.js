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
function getOverdueTasks(tasks) {
    const today = new Date();

    return tasks.filter(task =>
        !task.completed && new Date(task.deadline) < today
    );
}

function getUpcomingTasks(tasks, days = 7) {
    const today = new Date();
    const limit = new Date();
    limit.setDate(today.getDate() + days);

    return tasks.filter(task => {
        const deadline = new Date(task.deadline);
        return !task.completed && deadline >= today && deadline <= limit;
    });
}

function calculateAverageStudyHours(sessions) {
    if (!sessions.length) return 0;

    const total = sessions.reduce(
        (sum, session) => sum + Number(session.hours), 0
    );

    return Number((total / sessions.length).toFixed(2));
}

function getLongestStudySession(sessions) {
    if (!sessions.length) return null;

    return sessions.reduce((longest, session) =>
        Number(session.hours) > Number(longest.hours) ? session : longest
    );
}

function getStudySummary(tasks, sessions) {
    return {
        totalTasks: tasks.length,
        completedTasks: tasks.filter(task => task.completed).length,
        overdueTasks: getOverdueTasks(tasks).length,
        totalStudyHours: getTotalStudyHours(sessions),
        averageStudyHours: calculateAverageStudyHours(sessions)
    };
}
function getTasksByPriority(tasks, priority) {
    return tasks.filter(task =>
        task.priority?.toLowerCase() === priority.toLowerCase()
    );
}

function getSubjectStatistics(tasks) {
    return tasks.reduce((stats, task) => {
        const subject = task.subject || "Other";

        if (!stats[subject]) {
            stats[subject] = { total: 0, completed: 0, pending: 0 };
        }

        stats[subject].total++;

        if (task.completed) {
            stats[subject].completed++;
        } else {
            stats[subject].pending++;
        }

        return stats;
    }, {});
}

function getTaskCompletionRate(tasks) {
    if (!tasks.length) return 0;

    return Math.round(
        tasks.filter(task => task.completed).length / tasks.length * 100
    );
}

function getTasksDueToday(tasks) {
    const today = new Date().toDateString();

    return tasks.filter(task =>
        !task.completed &&
        new Date(task.deadline).toDateString() === today
    );
}
