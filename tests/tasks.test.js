const test = require("node:test");
const assert = require("node:assert/strict");

function pendingTasks(tasks) {
    return tasks.filter(task => !task.completed);
}

test("returns only pending tasks", () => {
    const tasks = [
        { title: "Maths", completed: false },
        { title: "DSA", completed: true },
        { title: "OS", completed: false }
    ];

    assert.equal(pendingTasks(tasks).length, 2);
});

test("returns empty array when all tasks are completed", () => {
    assert.deepEqual(
        pendingTasks([{ completed: true }]),
        []
    );
});

test("handles empty task list", () => {
    assert.deepEqual(pendingTasks([]), []);
});
