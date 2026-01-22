const timerMilliseconds = document.querySelector('.timer__milliseconds')
const timerSeconds = document.querySelector('.timer__seconds')
const timerMinutes = document.querySelector('.timer__minutes')

let cancelId;
let startTime;
let savedTime = 0;


function startTimer() {
    startTime = Date.now()
    cancelId = requestAnimationFrame(updateTimer)
}

function stopTimer() {
    savedTime = savedTime + Date.now() - startTime;
    cancelAnimationFrame(cancelId);
}

function resetTimer() {
    startTimer = Date.now

    timerMilliseconds.innerHTML = "000"
    timerSeconds.innerHTML = "00"
    timerMinutes.innerHTML = "00"
}

function updateTimer() {
    const millisElapsed = savedTime + Date.now() - startTime;
    const secondsElapsed = millisElapsed / 1000
    const minutesElapsed = millisElapsed / 60

    const millisText = millisElapsed % 1000
    const secondsText = Math.floor(secondsElapsed % 60)
    const minutesText = Math.floor(minutesElapsed)

    if (millisText.toString().length < 3 ) {
        millisText = millisText.toString().padStart("0", 3)
    }
    if (secondsText.toString().length === 1) {
        secondsText = "0" + secondsText;
    }
    if (minutesText.toString().length === 1) {
        minutesText = '0' + minutesText;
    }

    timerMilliseconds.innerHTML = millisText
    timerSeconds.innerHTML = secondsText
    timerMinutes.innerHTML = minutesText

    cancelId = requestAnimationFrame(updateTimer)

}