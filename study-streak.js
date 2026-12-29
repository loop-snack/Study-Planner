function calculateStudyStreak(activityDates) {
    const dates = [...new Set(activityDates)]
        .map(date => new Date(date).toISOString().slice(0, 10))
        .sort()
        .reverse();

    if (!dates.length) return 0;

    let streak = 1;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const first = new Date(dates[0]);
    const difference = Math.floor((today - first) / 86400000);

    if (difference > 1) return 0;

    for (let i = 1; i < dates.length; i++) {
        const current = new Date(dates[i - 1]);
        const previous = new Date(dates[i]);
        if ((current - previous) / 86400000 === 1) streak++;
        else break;
    }

    return streak;
}

if (typeof window !== "undefined") {
    window.calculateStudyStreak = calculateStudyStreak;
}
