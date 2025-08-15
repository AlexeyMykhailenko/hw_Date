class CountdownTimer {
    constructor({ selector, targetDate }) {
        this.timerS = document.querySelector(selector);
        this.targetDate = targetDate;
        this.timerId = null;

        this.days = this.timerS.querySelector('[data-value="days"]');
        this.hours = this.timerS.querySelector('[data-value="hours"]');
        this.mins = this.timerS.querySelector('[data-value="mins"]');
        this.secs = this.timerS.querySelector('[data-value="secs"]');

        this.start();
    };

    start() {
        this.updateDisplay();
        this.timerId = setInterval(() => {
            this.updateDisplay();
        }, 1000);
    };

    updateDisplay() {
        const currentTime = Date.now();
        const time = this.targetDate - currentTime;

        if (time <= 0) {
            clearInterval(this.timerId);
            this.setTime(0, 0, 0, 0);
            return;
        }

        const days = Math.floor(time / (1000 * 60 * 60 * 24));
        const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((time % (1000 * 60)) / (1000));

        this.setTime(days, hours, mins, secs);
    };

    setTime(days, hours, mins, secs) {
        this.days.innerText = days;
        this.hours.innerText = this.timeFormatter(hours);
        this.mins.innerText = this.timeFormatter(mins);
        this.secs.innerText = this.timeFormatter(secs);
    };

    timeFormatter(timeValue) {
        return String(timeValue).padStart(2, "0");
    };
};

new CountdownTimer({
    selector: "#timer-1",
    targetDate: new Date("Aug 17 2025")
});