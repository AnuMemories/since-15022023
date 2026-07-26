const START_DATE = new Date(2023, 1, 15, 0, 0, 0);
function updateCounter() {
    const now = new Date();
    let currentTemp = new Date(START_DATE);
    let years = now.getFullYear() - currentTemp.getFullYear();
    let tempDate = new Date(START_DATE);
    tempDate.setFullYear(START_DATE.getFullYear() + years);
    if (tempDate > now) years--;
    currentTemp.setFullYear(START_DATE.getFullYear() + years);
    let months = 0;
    while (true) {
        let nextMonth = new Date(currentTemp);
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        if (nextMonth <= now) { months++; currentTemp = nextMonth; } else { break; }
    }
    let diffMs = now - currentTemp;
    let days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    diffMs -= days * (1000 * 60 * 60 * 24);
    let hours = Math.floor(diffMs / (1000 * 60 * 60));
    diffMs -= hours * (1000 * 60 * 60);
    let minutes = Math.floor(diffMs / (1000 * 60));
    diffMs -= minutes * (1000 * 60);
    let seconds = Math.floor(diffMs / 1000);

    document.getElementById('years').innerText = String(years).padStart(2, '0');
    document.getElementById('months').innerText = String(months).padStart(2, '0');
    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');

    const totalMs = now - START_DATE;
    const totalSecs = Math.floor(totalMs / 1000);
    const totalMins = Math.floor(totalSecs / 60);
    const totalHrs = Math.floor(totalMins / 60);
    const totalDaysVal = Math.floor(totalHrs / 24);

    document.getElementById('total-days').innerText = totalDaysVal.toLocaleString();
    document.getElementById('total-hours').innerText = totalHrs.toLocaleString();
    document.getElementById('total-minutes').innerText = totalMins.toLocaleString();
    document.getElementById('total-seconds').innerText = totalSecs.toLocaleString();
}
setInterval(updateCounter, 1000);
updateCounter();
