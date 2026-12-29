function generateWeeklyStudyReport(sessions) {
    const report = {};

    for (const session of sessions) {
        const date = new Date(session.date);
        if (Number.isNaN(date.getTime())) continue;

        const day = date.toISOString().slice(0, 10);
        report[day] = (report[day] || 0) + Number(session.hours || 0);
    }

    return Object.entries(report)
        .map(([date, hours]) => ({ date, hours }))
        .sort((a, b) => a.date.localeCompare(b.date));
}

if (typeof window !== "undefined") {
    window.generateWeeklyStudyReport = generateWeeklyStudyReport;
}
