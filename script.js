const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");

let timeLeft = 25 * 60; // 1500 detik

startBtn.addEventListener("click", () => {

    setInterval(() => {

        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerDisplay.textContent =
            `${minutes}:${seconds.toString().padStart(2, "0")}`;

    }, 1000);

});