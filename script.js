window.onload = function () {
    let sec = 0;
    let ms = 0;
    let timer;
    let secText = document.getElementById("seconds");
    let msText = document.getElementById("milliseconds");
    document.getElementById("button-start").onclick = function () {
        timer = setInterval(run, 10);
    };
    document.getElementById("button-stop").onclick = function () {
        clearInterval(timer);
    };
    document.getElementById("button-reset").onclick = function () {
        clearInterval(timer);
        sec = 0;
        ms = 0;
        secText.innerHTML = "00";
        msText.innerHTML = "00";

    };
    function run() {
        ms++;
        if (ms == 100) {
            sec++;
            ms = 0;
        }
        msText.innerHTML = ms;
        secText.innerHTML = sec;
    }

};