const test = require("node:test");
const assert = require("node:assert/strict");

function calculateProgress(tasks) {
    const completed = tasks.filter(task => task.completed).length;
    return tasks.length
        ? Math.round(completed / tasks.length * 100)
        : 0;
}

test("calculates study completion percentage", () => {
    assert.equal(
        calculateProgress([
            { completed: true },
            { completed: true },
            { completed: false },
            { completed: false }
        ]),
        50
    );
});

test("returns zero for an empty task list", () => {
    assert.equal(calculateProgress([]), 0);
});
