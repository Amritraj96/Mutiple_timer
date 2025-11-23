const input = document.querySelector("input[type='time']");
const setBtn = document.querySelector(".set button");

setBtn.addEventListener("click", () => {
    if (!input.value) return;

    const [hours, minutes] = input.value.split(":");
    const totalMs = (Number(hours) * 3600 + Number(minutes) * 60) * 1000;
    const endTime = Date.now() + totalMs;

    createTimer(endTime);
    input.value = "";
});


function createTimer(endTime) {
    const timerDiv = document.createElement("div");
    timerDiv.className = "timer";

    const display = document.createElement("div");
    display.className = "time-display";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    const text = document.createElement("h2");
    text.textContent = "Time left: "

    timerDiv.appendChild(text);
    timerDiv.appendChild(display);
    timerDiv.appendChild(deleteBtn);
    

    document.body.appendChild(timerDiv);

    // Update timer every second
    const interval = setInterval(() => {
        const remaining = endTime - Date.now();

        if (remaining <= 0) {
            clearInterval(interval);
            display.textContent = "Time's up!";
            return;
        }

        const hrs = Math.floor((remaining / (1000 * 60 * 60)));
        const mins = Math.floor((remaining / (1000 * 60)) % 60);
        const secs = Math.floor((remaining / 1000) % 60);

        display.textContent =
            `${hrs.toString().padStart(2, '0')}:` +
            `${mins.toString().padStart(2, '0')}:` +
            `${secs.toString().padStart(2, '0')}`;
    }, 1000);

    // Delete timer
    deleteBtn.addEventListener("click", () => {
        clearInterval(interval);
        timerDiv.remove();
    });
}