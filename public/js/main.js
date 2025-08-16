(function () {
    var CHOICES = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];
    function imgPath(choice) {
        return "../assets/".concat(choice, ".png");
    }
    function randomChoice(arr) {
        var i = Math.floor(Math.random() * arr.length);
        return arr[i];
    }
    function selectChoice(choice) {
        var playerImg = document.getElementById('player-img');
        var systemImg = document.getElementById('system-img');
        var resultEl = document.getElementById('result');
        if (!playerImg || !systemImg)
            return;
        playerImg.src = imgPath(choice);
        playerImg.alt = "Tu elecci\u00F3n: ".concat(choice);
        var sys = randomChoice(CHOICES);
        systemImg.src = imgPath(sys);
        systemImg.alt = "Sistema: ".concat(sys);
        if (resultEl) {
            if (choice === sys) {
                resultEl.innerText = 'Ninguno gana es empate';
                console.log(resultEl.innerText);
                return;
            }
            var ivanGana = (choice === 'tijera' && sys === 'papel') || (choice === 'papel' && sys === 'piedra') || (choice === 'piedra' && sys === 'lagarto') ||
                (choice === 'lagarto' && sys === 'spock') || (choice === 'spock' && sys === 'tijera') || (choice === 'tijera' && sys === 'lagarto') ||
                (choice === 'lagarto' && sys === 'papel') || (choice === 'papel' && sys === 'spock') || (choice === 'spock' && sys === 'piedra');
            console.log(ivanGana);
            resultEl.innerText = ivanGana ? 'Ivan gana, Sheldon esta ENOJADO' : 'Sheldon gana';
            console.log(resultEl.innerText);
        }
    }
    window.selectChoice = selectChoice;
})();
