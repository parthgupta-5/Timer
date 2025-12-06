Notification.requestPermission();

let alarm = new Audio("audio.wav");

let input = document.getElementById("seconds");
let startBtn = document.getElementById("start");
let pauseResumeBtn = document.getElementById("pauseResume");
let stopBtn = document.getElementById("stop");
let display = document.getElementById("display");

let timer = null;
let remaining = 0;
let isRunning = false;
let isPaused = false;

// START
startBtn.addEventListener("click", () => {
    let seconds = Number(input.value);

    if (!seconds || seconds <= 0) {
        display.textContent = "Invalid";
        return;
    }

    remaining = seconds;
    display.textContent = remaining;

    clearInterval(timer);
    alarm.pause();
    alarm.currentTime = 0;

    isRunning = true;
    isPaused = false;
    pauseResumeBtn.textContent = "Pause";

    timer = setInterval(updateTimer, 1000);
});

// PAUSE / RESUME
pauseResumeBtn.addEventListener("click", () => {
    if (!isRunning) return;

    if (!isPaused) {
        clearInterval(timer);
        isPaused = true;
        pauseResumeBtn.textContent = "Resume";
    } else {
        isPaused = false;
        pauseResumeBtn.textContent = "Pause";
        timer = setInterval(updateTimer, 1000);
    }
});

// STOP
stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    isRunning = false;
    isPaused = false;
    remaining = 0;

    display.textContent = "Stopped";

    alarm.pause();
    alarm.currentTime = 0;

    pauseResumeBtn.textContent = "Pause";
    input.value = ""; // reset input when stopped
});

// COUNTDOWN
function updateTimer() {
    remaining--;
    display.textContent = remaining;

    if (remaining <= 0) {
        clearInterval(timer);
        isRunning = false;
        display.textContent = "Done";

        // 🔥 RESET INPUT WHEN TIMER ENDS
        input.value = "";

        if (Notification.permission === "granted") {
            new Notification("⏰ Timer Finished");
        }

        alarm.currentTime = 0;
        alarm.play();
    }
}