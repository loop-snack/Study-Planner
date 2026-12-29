function calculateDailyStudyTarget(targetHours, completedHours) {
    const target = Math.max(0, Number(targetHours) || 0);
    const completed = Math.max(0, Number(completedHours) || 0);

    return {
        target,
        completed,
        remaining: Math.max(0, target - completed),
        percentage: target
            ? Math.min(100, Math.round(completed / target * 100))
            : 0
    };
}

if (typeof window !== "undefined") {
    window.calculateDailyStudyTarget = calculateDailyStudyTarget;
}
