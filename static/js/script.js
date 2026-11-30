console.log("chess.js loaded");

const chessboard = document.querySelector(".chessboard");
const chessContainer = document.querySelector(".chess-container");

for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    const square = document.createElement("button");

    square.classList.add("square");
    square.id = `square-${row}-${col}`;

    if ((row + col) % 2 === 0) {
      square.classList.add("light");
    } else {
      square.classList.add("dark");
    }

    square.dataset.row = row;
    square.dataset.col = col;

    chessboard.appendChild(square);
  }
}

const DREI_D_Button = document.getElementById("toggle-3d");

DREI_D_Button.addEventListener("click", (event) => {
  console.log("3D button clicked");
  chessboard.classList.toggle("three-d");
  chessContainer.classList.toggle("three-d-container");
});

class Figure {
  constructor(type, color, row, col, svg) {
    this.type = type;
    this.color = color;
    this.row = row;
    this.col = col;
    this.svg = svg;
  }
}

function start_postion() {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.getElementById(`square-${row}-${col}`);
      let piece = null;
      const svg = document.createElement("img");

      if (row >= 2 && row <= 5) {
        continue;
      }
      const color = row <= 1 ? "b" : "w";

      svg.classList.add("piece");
      if (row === 1 || row === 6) {
        piece = "p";
      }
      if (row === 0 || row === 7) {
        if (col === 0 || col === 7) {
          piece = "r";
        }
        if (col === 1 || col === 6) {
          piece = "n";
        }
        if (col === 2 || col === 5) {
          piece = "b";
        }
        if (col === 3) {
          piece = "k";
        }
        if (col === 4) {
          piece = "q";
        }
      }

      svg.src = `/static/images/${color}${piece}.svg`;
      square.appendChild(svg);
    }
  }
}

function click_board() {
  const all_square = document.querySelectorAll(".square");

  all_square.forEach((square) => {
    square.addEventListener("click", (event) => {
      all_square.forEach((square) => {
        square.classList.remove("selected");
      });

      event.currentTarget.classList.add("selected");

      console.log(event.currentTarget.id);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  start_postion();
  click_board();
});
