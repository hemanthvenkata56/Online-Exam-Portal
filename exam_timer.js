/**
 * Countdown Exam Timer for Online Exam Portal
 * Supports countdown display and auto-submission when time expires.
 */
class ExamTimer {
  constructor(durationSeconds, onTick, onExpire) {
    this.remainingSeconds = durationSeconds;
    this.onTick = onTick;
    this.onExpire = onExpire;
    this.intervalId = null;
  }

  start() {
    if (this.intervalId) return;
    this.onTick(this.formatTime());
    this.intervalId = setInterval(() => {
      this.remainingSeconds -= 1;
      this.onTick(this.formatTime());
      if (this.remainingSeconds <= 0) {
        this.stop();
        this.onExpire();
      }
    }, 1000);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  formatTime() {
    const mins = Math.floor(Math.max(0, this.remainingSeconds) / 60);
    const secs = Math.max(0, this.remainingSeconds) % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
}

if (typeof module !== "undefined") {
  module.exports = ExamTimer;
}
