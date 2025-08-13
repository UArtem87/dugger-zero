let currentPlayer = Math.floor(Math.random() * 2) + 1;
let boardState = Array(9).fill('');
const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const player1 = document.querySelector('.title1');
const player2 = document.querySelector('.title2');
const btn = document.getElementById('btn');
const win1 = document.getElementById('player11');
const win2 = document.getElementById('player22');

function getCurrentPlayer(player) {
  player1.classList.remove('active');
  player2.classList.remove('active');

  if (player === 1) {
    player1.classList.add('active');
  } else {
    player2.classList.add('active');
  }
};

getCurrentPlayer(currentPlayer);

function checkWinner() {
  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
      if (boardState[a] === 'x') {
        win1.classList.add('win1');
        return true;

      } else if (boardState[a] === 'o') {
        win2.classList.add('win2');
        return true;

      };
    }


  }
  if (!boardState.includes('')) {
    alert('Нічия');
    return true;
  }
  return false;
}

function handleMove(cellNum) {
  const targetBox = document.getElementById(cellNum);
  if (targetBox) {
    const numEl = targetBox.querySelector('.num');
    const playerMark = currentPlayer === 1 ? 'x' : 'o';

    if (targetBox && !targetBox.classList.contains('player1') && !targetBox.classList.contains('player2')) {

      if (numEl) {
        numEl.textContent = ''
      };

      if (currentPlayer === 1) {
        targetBox.classList.add('player1');
      } else {
        targetBox.classList.add('player2');
      };
      boardState[parseInt(cellNum) - 1] = playerMark;
      if (checkWinner()) {

        return;
      }

      currentPlayer = currentPlayer === 1 ? 2 : 1;
      getCurrentPlayer(currentPlayer);
    };
  }
};


document.addEventListener('keydown', event => {
  const keyCode = event.code;
  const cellNum = event.key;

  if (cellNum >= '1' && cellNum <= '9') {
    if (currentPlayer === 1 && keyCode.includes("Digit")) {
      handleMove(cellNum);
    } else if (currentPlayer === 2 && keyCode.includes("Numpad")) {
      handleMove(cellNum);
    };
  };
});

btn.addEventListener('click', () => {
  location.reload();
});













