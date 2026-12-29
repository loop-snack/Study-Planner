const StudyStorage = {
    key: "studyPlannerTasks",

    getAll() {
        try {
            return JSON.parse(localStorage.getItem(this.key)) || [];
        } catch {
            return [];
        }
    },

    save(tasks) {
        localStorage.setItem(this.key, JSON.stringify(tasks));
    },

    add(task) {
        const tasks = this.getAll();
        tasks.push(task);
        this.save(tasks);
        return tasks;
    },

    remove(id) {
        const tasks = this.getAll().filter(t => String(t.id) !== String(id));
        this.save(tasks);
        return tasks;
    }
};

if (typeof window !== "undefined") {
    window.StudyStorage = StudyStorage;
}
