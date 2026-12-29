const test = require("node:test");
const assert = require("node:assert/strict");

function buildStudyDashboard(tasks) {
    const completed = tasks.filter(t => t.completed).length;
    return {
        total: tasks.length,
        completed,
        pending: tasks.length - completed,
        percentage: tasks.length
            ? Math.round(completed / tasks.length * 100)
            : 0
    };
}

test("calculates study task progress", () => {
    const result = buildStudyDashboard([
        { completed: true },
        { completed: false },
        { completed: true }
    ]);

    assert.deepEqual(result, {
        total: 3,
        completed: 2,
        pending: 1,
        percentage: 67
    });
});

test("handles an empty task list", () => {
    assert.equal(buildStudyDashboard([]).percentage, 0);
});
