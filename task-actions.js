function toggleStudyTaskCompletion(id) {
    const tasks = window.StudyStorage?.getAll() || [];
    const updated = tasks.map(task =>
        String(task.id) === String(id)
            ? { ...task, completed: !task.completed }
            : task
    );

    window.StudyStorage?.save(updated);
    window.refreshStudyDashboard?.();

    return updated;
}

if (typeof window !== "undefined") {
    window.toggleStudyTaskCompletion = toggleStudyTaskCompletion;
}
