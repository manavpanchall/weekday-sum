function solution(D) {
    const daysOrder = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const daySums = {
        'Sun': 0, 'Mon': 0, 'Tue': 0, 'Wed': 0, 
        'Thu': 0, 'Fri': 0, 'Sat': 0
    };
    const dayCounts = {
        'Sun': 0, 'Mon': 0, 'Tue': 0, 'Wed': 0, 
        'Thu': 0, 'Fri': 0, 'Sat': 0
    };
    
    for (const dateStr in D) {
        if (D.hasOwnProperty(dateStr)) {
            const date = new Date(dateStr);
            const dayName = daysOrder[date.getDay()];
            daySums[dayName] += D[dateStr];
            dayCounts[dayName]++;
        }
    }
    
    const result = {};
    for (const day of daysOrder) {
        result[day] = dayCounts[day] > 0 ? daySums[day] : null;
    }
    
    for (let i = 0; i < daysOrder.length; i++) {
        const day = daysOrder[i];
        if (result[day] === null) {
            let prevDayIndex = (i - 1 + daysOrder.length) % daysOrder.length;
            while (result[daysOrder[prevDayIndex]] === null) {
                prevDayIndex = (prevDayIndex - 1 + daysOrder.length) % daysOrder.length;
            }
            
            let nextDayIndex = (i + 1) % daysOrder.length;
            while (result[daysOrder[nextDayIndex]] === null) {
                nextDayIndex = (nextDayIndex + 1) % daysOrder.length;
            }
            
            result[day] = Math.round(
                (result[daysOrder[prevDayIndex]] + result[daysOrder[nextDayIndex]]) / 2
            );
        }
    }
    
    return result;
}

module.exports = solution;