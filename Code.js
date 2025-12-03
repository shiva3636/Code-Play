// This function will convert HH:MM to AM/PM time format
// Test Case: 
//  "18:30" - 6:30AM
//  "23:59" = 11:59AM

const formatTime = (timeStr) => {
    if (!timeStr) return "Bad format";
    let [h, m] = timeStr.split(":");
    if (isNaN(hh) || !m) return "Bad format";
    const hh = Number(h);

    if (hh === 0) return `12:${m}AM`;
    if (hh > 0 && hh < 12) return `${hh}:${m}AM`;
    if (hh === 12) return `12:${m}PM`;
    if (hh > 12 && hh <= 23) return `${hh - 12}:${m}AM`;

    return "Bad format";
};

const result = formatTime("18:30");
const result1 = formatTime("23:59");
console.log(result, result1);