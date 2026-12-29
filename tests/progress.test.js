const test = require("node:test");
const assert = require("node:assert/strict");

function calculateProgress(tasks) {
    if (!tasks.length) return 0;
    return Math.round(tasks.filter(t => t.completed).length / tasks.length * 100);
}

test("empty task list returns zero progress", () => {
    assert.equal(calculateProgress([]), 0);
});

test("completed tasks calculate correct progress", () => {
    assert.equal(calculateProgress([
        { completed: true },
        { completed: false }
    ]), 50);
});

test("all completed tasks return 100 percent", () => {
    assert.equal(calculateProgress([
        { completed: true },
        { completed: true }
    ]), 100);
});
