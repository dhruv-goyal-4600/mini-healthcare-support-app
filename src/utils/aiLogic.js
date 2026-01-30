/**
 * Mock AI Logic for Data Summary
 * 
 * This module simulates an AI analyzing the dataset to provide insights.
 * It calculates stats but presents them in a natural language format.
 */

export const analyzeData = (requests) => {
    if (!requests || requests.length === 0) {
        return {
            summary: "No data available for analysis yet.",
            stats: null
        };
    }

    const total = requests.length;

    // Count types
    const typeCounts = requests.reduce((acc, req) => {
        acc[req.type] = (acc[req.type] || 0) + 1;
        return acc;
    }, {});

    // Find most common type
    let mostCommonType = '';
    let maxCount = 0;
    for (const [type, count] of Object.entries(typeCounts)) {
        if (count > maxCount) {
            maxCount = count;
            mostCommonType = type;
        }
    }

    // Check for emergencies
    const emergencyCount = requests.filter(r => r.type === 'Emergency Help').length;
    const hasEmergency = emergencyCount > 0;

    // Generate "AI" Insights
    const insights = [];

    // Insight 1: Volume
    insights.push(`We have received a total of ${total} support request${total !== 1 ? 's' : ''} so far.`);

    // Insight 2: Pattern
    insights.push(`The most urgent category appears to be **${mostCommonType}**, accounting for ${Math.round((maxCount / total) * 100)}% of all intakes.`);

    // Insight 3: Critical Alert
    if (hasEmergency) {
        insights.push(`⚠️ ALERT: There are ${emergencyCount} flagged emergency case(s) that require immediate attention.`);
    } else {
        insights.push(`✅ Currently, there are no immediate life-threatening emergency requests logged.`);
    }

    // Insight 4: Trend (Mock)
    const trends = [
        "Patient needs are diversifying, but consistent follow-ups are recommended.",
        "Resource allocation should prioritize medical supplies based on current inflow.",
        "Mental health inquiries are stable; ensure counseling slots are available."
    ];
    // Pick a random trend for "flavor" if we have enough data
    if (total > 3) {
        insights.push(`💡 AI Observation: ${trends[Math.floor(Math.random() * trends.length)]}`);
    }

    return {
        total,
        typeCounts,
        mostCommonType,
        emergencyCount,
        insights
    };
};
