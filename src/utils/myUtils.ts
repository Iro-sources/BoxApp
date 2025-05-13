export function getTimelineTimestamp(filterTitle: string) {
    const now = new Date();

    switch (filterTitle) {
        case "This Week":
            // Get the start of the current week (Monday)
            const startOfWeek = new Date(now);
            startOfWeek.setDate(now.getDate() - now.getDay() + 1); // Set to Monday
            return Math.floor(startOfWeek.getTime() / 1000); // Convert to Unix timestamp

        case "This Month":
            // Get the start of the current month
            const startOfMonth = new Date(now);
            startOfMonth.setDate(1); // Set to 1st day of the month
            return Math.floor(startOfMonth.getTime() / 1000); // Convert to Unix timestamp

        case "Last 6 Months":
            // Get the timestamp 6 months ago
            const sixMonthsAgo = new Date(now);
            sixMonthsAgo.setMonth(now.getMonth() - 6);
            return Math.floor(sixMonthsAgo.getTime() / 1000); // Convert to Unix timestamp

        case "This Year":
            // Get the start of the current year
            const startOfYear = new Date(now);
            startOfYear.setFullYear(now.getFullYear() - 1);
            return Math.floor(startOfYear.getTime() / 1000); // Convert to Unix timestamp

            // startOfYear.setMonth(0); // Set to January
            // startOfYear.setDate(1); // Set to 1st day of the year
            // startOfYear.setHours(0, 0, 0, 0);
            // return Math.floor(startOfYear.getTime() / 1000); // Convert to Unix timestamp

        default:
            return null; // If the title doesn't match any of the cases
    }
}