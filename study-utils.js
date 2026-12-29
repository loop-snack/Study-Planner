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
function getWeeklyStudyHours(sessions) {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    return sessions
        .filter(s => new Date(s.date) >= weekAgo)
        .reduce((sum, s) => sum + Number(s.hours || 0), 0);
}

function getSubjectProgress(tasks) {
    const subjects = {};

    tasks.forEach(task => {
        const subject = task.subject || "Other";
        if (!subjects[subject]) subjects[subject] = { total: 0, completed: 0 };
        subjects[subject].total++;
        if (task.completed) subjects[subject].completed++;
    });

    return subjects;
}

function getPendingTaskCount(tasks) {
    return tasks.filter(task => !task.completed).length;
}

function getStudyStreak(sessions) {
    const dates = new Set(sessions.map(s =>
        new Date(s.date).toDateString()
    ));
    let streak = 0;
    const day = new Date();

    while (dates.has(day.toDateString())) {
        streak++;
        day.setDate(day.getDate() - 1);
    }
    return streak;
}
function validateStudySession(session) {
    return Boolean(
        session.subject &&
        Number(session.hours) > 0 &&
        session.date
    );
}

function getStudySessionCount(sessions) {
    return sessions.length;
}

function getSubjectStudyHours(sessions) {
    return sessions.reduce((result, session) => {
        const subject = session.subject || "Other";
        result[subject] = (result[subject] || 0) + Number(session.hours || 0);
        return result;
    }, {});
}

function getMostStudiedSubject(sessions) {
    const hours = getSubjectStudyHours(sessions);
    const subjects = Object.entries(hours);
    if (!subjects.length) return null;
    return subjects.sort((a, b) => b[1] - a[1])[0][0];
}
function getTasksBySubjectAndStatus(tasks, subject, completed) {
    return tasks.filter(task =>
        task.subject === subject && task.completed === completed
    );
}

function getTaskPrioritySummary(tasks) {
    return tasks.reduce((summary, task) => {
        const priority = task.priority || "Normal";
        summary[priority] = (summary[priority] || 0) + 1;
        return summary;
    }, {});
}

function getNextDeadline(tasks) {
    const pending = tasks
        .filter(task => !task.completed && task.deadline)
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    return pending.length ? pending[0] : null;
}
function getStudyCompletionPercentage(tasks) {
    return tasks.length
        ? Math.round(tasks.filter(t => t.completed).length / tasks.length * 100)
        : 0;
}

function getStudyHoursByDay(sessions) {
    return sessions.reduce((result, session) => {
        const day = new Date(session.date).toDateString();
        result[day] = (result[day] || 0) + Number(session.hours || 0);
        return result;
    }, {});
}

function getStudySessionAverage(sessions) {
    return sessions.length
        ? sessions.reduce((sum, s) => sum + Number(s.hours || 0), 0) / sessions.length
        : 0;
}
function exportStudySummary(tasks, sessions) {
    return {
        generatedAt: new Date().toISOString(),
        totalTasks: tasks.length,
        completedTasks: tasks.filter(t => t.completed).length,
        pendingTasks: tasks.filter(t => !t.completed).length,
        totalStudyHours: getTotalStudyHours(sessions)
    };
}

function getTasksWithoutDeadline(tasks) {
    return tasks.filter(task => !task.deadline);
}

function getTasksByCompletion(tasks, completed = true) {
    return tasks.filter(task => task.completed === completed);
}
function getStudyHoursBySubject(sessions) {
    return sessions.reduce((summary, session) => {
        const subject = session.subject || "Other";
        summary[subject] = (summary[subject] || 0) +
            Number(session.hours || 0);
        return summary;
    }, {});
}

function getStudySessionRange(sessions) {
    if (!sessions.length) return { minimum: 0, maximum: 0 };

    const hours = sessions.map(s => Number(s.hours || 0));
    return {
        minimum: Math.min(...hours),
        maximum: Math.max(...hours)
    };
}

function getSessionsForSubject(sessions, subject) {
    return sessions.filter(s =>
        s.subject?.toLowerCase() === subject.toLowerCase()
    );
}
function generateStudyReport(tasks, sessions) {
    const subjects = getSubjectStudyHours(sessions);

    return {
        totalTasks: tasks.length,
        completed: tasks.filter(t => t.completed).length,
        pending: tasks.filter(t => !t.completed).length,
        totalHours: getTotalStudyHours(sessions),
        subjectBreakdown: subjects
    };
}

function getTaskCompletionBySubject(tasks) {
    return tasks.reduce((result, task) => {
        const subject = task.subject || "Other";

        if (!result[subject]) {
            result[subject] = { total: 0, completed: 0 };
        }

        result[subject].total++;
        if (task.completed) result[subject].completed++;

        return result;
    }, {});
}
function getTasksDueWithinHours(tasks, hours = 24) {
    const now = Date.now();
    const deadline = now + hours * 60 * 60 * 1000;

    return tasks.filter(task => {
        const time = new Date(task.deadline).getTime();
        return !task.completed && time >= now && time <= deadline;
    });
}

function getStudyGoalProgress(actualHours, targetHours) {
    if (Number(targetHours) <= 0) return 0;

    return Math.min(
        100,
        Math.round(Number(actualHours) / Number(targetHours) * 100)
    );
}

function getRemainingStudyHours(actualHours, targetHours) {
    return Math.max(0, Number(targetHours) - Number(actualHours));
}
function isValidDeadline(deadline) {
    return !Number.isNaN(new Date(deadline).getTime());
}

function getDaysUntilDeadline(deadline) {
    const difference = new Date(deadline) - new Date();
    return Math.ceil(difference / (1000 * 60 * 60 * 24));
}

function getTasksDueThisMonth(tasks) {
    const now = new Date();

    return tasks.filter(task => {
        const date = new Date(task.deadline);
        return !task.completed &&
            date.getMonth() === now.getMonth() &&
            date.getFullYear() === now.getFullYear();
    });
}
function getTasksByKeyword(tasks, keyword) {
    const query = keyword.trim().toLowerCase();

    return tasks.filter(task =>
        [task.title, task.subject, task.description]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(query)
    );
}

function getUniqueSubjects(tasks) {
    return [...new Set(tasks.map(t => t.subject).filter(Boolean))];
}

function getTasksBySubject(tasks, subject) {
    return tasks.filter(task => task.subject === subject);
}
function validateStudyTask(task) {
    const errors = [];

    if (!task || typeof task !== "object") {
        return ["Task must be an object."];
    }

    if (!task.title || !task.title.trim()) {
        errors.push("Task title is required.");
    }

    if (!task.subject || !task.subject.trim()) {
        errors.push("Subject is required.");
    }

    if (task.deadline && !isValidDeadline(task.deadline)) {
        errors.push("Deadline is invalid.");
    }

    return errors;
}

function getTasksDueSoon(tasks, days = 7) {
    return tasks.filter(task => {
        const remaining = getDaysUntilDeadline(task.deadline);
        return !task.completed && remaining >= 0 && remaining <= days;
    });
}
function getStudyTasksByStatus(tasks, status) {
    return tasks.filter(task =>
        status === "completed" ? task.completed : !task.completed
    );
}

function sortTasksByDeadline(tasks) {
    return [...tasks].sort((a, b) =>
        new Date(a.deadline) - new Date(b.deadline)
    );
}

function getTasksWithoutSubject(tasks) {
    return tasks.filter(task => !task.subject);
}
