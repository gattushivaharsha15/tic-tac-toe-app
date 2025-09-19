const board = document.getElementById("board");
const result = document.getElementById("result");
let cells = Array(9).fill("");

function checkWin(player) {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return wins.some(p => p.every(i => cells[i] === player));
}

function computerMove() {
  let empty = cells.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  if (empty.length === 0) return;
  let move = empty[Math.floor(Math.random() * empty.length)];
  cells[move] = "O";
  document.getElementById(move).innerText = "O";
  if (checkWin("O")) {
    result.innerText = "Computer Wins!";
    setTimeout(reset, 2000);
  }
}

function reset() {
  cells.fill("");
  result.innerText = "";
  document.querySelectorAll(".cell").forEach(c => c.innerText = "");
}

for (let i = 0; i < 9; i++) {
  let div = document.createElement("div");
  div.className = "cell";
  div.id = i;
  div.onclick = function() {
    if (cells[i] === "") {
      cells[i] = "X";
      div.innerText = "X";
      if (checkWin("X")) {
        result.innerText = "You Win!";
        setTimeout(reset, 2000);
        return;
      }
      if (!cells.includes("")) {
        result.innerText = "Draw!";
        setTimeout(reset, 2000);
        return;
      }
      computerMove();
    }
  };
  board.appendChild(div);
}
