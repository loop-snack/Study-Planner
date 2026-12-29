document.addEventListener("DOMContentLoaded", () => {
    const filter = document.getElementById("studyPriorityFilter");
    const exportButton = document.getElementById("studyExportButton");

    function updatePriorityView() {
        if (!window.StudyStorage || !window.getPriorityTasks) return;

        const tasks = window.getPriorityTasks(window.StudyStorage.getAll());
        const selected = filter ? filter.value : "";

        const visible = selected
            ? tasks.filter(task =>
                String(task.priority || "low").toLowerCase() === selected
            )
            : tasks;

        const message = document.getElementById("studyGoalMessage");
        if (message) {
            message.textContent = `${visible.length} matching tasks`;
        }
    }

    if (filter) filter.addEventListener("change", updatePriorityView);

    if (exportButton) {
        exportButton.addEventListener("click", () => {
            const tasks = window.StudyStorage?.getAll() || [];
            window.downloadStudyTasks?.(tasks);
        });
    }

    updatePriorityView();
});
