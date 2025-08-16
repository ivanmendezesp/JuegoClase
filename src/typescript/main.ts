type Choice = 'piedra' | 'papel' | 'tijera' | 'lagarto' | 'spock';

(function () {
  const CHOICES: Choice[] = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];

  function imgPath(choice: Choice): string {
    return `../assets/${choice}.png`;
  }

  function randomChoice(arr: Choice[]): Choice {
    const i = Math.floor(Math.random() * arr.length);
    return arr[i];
  }

  function selectChoice(choice: Choice): void {
    const playerImg = document.getElementById('player-img') as HTMLImageElement | null;
    const systemImg = document.getElementById('system-img') as HTMLImageElement | null;
    const resultEl = document.getElementById('result') as HTMLDivElement | null;
    if (!playerImg || !systemImg) return;

    playerImg.src = imgPath(choice);
    playerImg.alt = `Tu elección: ${choice}`;

    const sys = randomChoice(CHOICES);
    systemImg.src = imgPath(sys);
    systemImg.alt = `Sistema: ${sys}`;

    if (resultEl) {
      if (choice === sys) {
        resultEl.innerText = 'Ninguno gana es empate';
        console.log(resultEl.innerText);
        return;
      }


      const ivanGana =

        (choice === 'tijera' && sys === 'papel') || (choice === 'papel' && sys === 'piedra') || (choice === 'piedra' && sys === 'lagarto') || 
        (choice === 'lagarto' && sys === 'spock') || (choice === 'spock' && sys === 'tijera') || (choice === 'tijera' && sys === 'lagarto') || 
        (choice === 'lagarto' && sys === 'papel') || (choice === 'papel' && sys === 'spock') || (choice === 'spock' && sys === 'piedra'); 

        console.log(ivanGana);
        resultEl.innerText = ivanGana ? 'Ivan gana, Sheldon esta ENOJADO' : 'Sheldon gana';
        console.log(resultEl.innerText);
    }
  }

  (window as any).selectChoice = selectChoice;
})();
