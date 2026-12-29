function filterStudyTasks(tasks, filters = {}) {
    return tasks.filter(task => {
        if (filters.subject && task.subject !== filters.subject) {
            return false;
        }

        if (filters.completed !== undefined &&
            task.completed !== filters.completed) {
            return false;
        }

        if (filters.keyword) {
            const text = `${task.title || ""} ${task.subject || ""}`.toLowerCase();
            if (!text.includes(filters.keyword.toLowerCase())) {
                return false;
            }
        }

        return true;
    });
}

if (typeof window !== "undefined") {
    window.filterStudyTasks = filterStudyTasks;
}
