function calculateSubjectCompletion(tasks) {
    const subjects = {};

    for (const task of tasks) {
        const subject = task.subject || "Other";

        if (!subjects[subject]) {
            subjects[subject] = { total: 0, completed: 0 };
        }

        subjects[subject].total++;

        if (task.completed) {
            subjects[subject].completed++;
        }
    }

    return Object.entries(subjects).map(([subject, data]) => ({
        subject,
        total: data.total,
        completed: data.completed,
        percentage: Math.round(data.completed / data.total * 100)
    }));
}

if (typeof window !== "undefined") {
    window.calculateSubjectCompletion = calculateSubjectCompletion;
}
