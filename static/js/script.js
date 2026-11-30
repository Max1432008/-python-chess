console.log("chess.js loaded");

const FIGURE_RULES = {
  pawn: {
    moves: [
      [-1, 0],
      [-2, 0],
    ],
    attacks: [
      [-1, -1],
      [-1, 1],
    ],
  },

  rook: {
    moves: [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ],
    sliding: true,
  },

  knight: {
    moves: [
      [-2, -1],
      [-2, 1],
      [2, -1],
      [2, 1],
      [-1, -2],
      [-1, 2],
      [1, -2],
      [1, 2],
    ],
  },

  bishop: {
    moves: [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ],
    sliding: true,
  },

  queen: {
    moves: [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ],
    sliding: true,
  },

  king: {
    moves: [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ],
  },
};

const chessboard = document.querySelector(".chessboard");
const chessContainer = document.querySelector(".chess-container");

class Figure {
  constructor(type, color, row, col, svg, name) {
    this.name = name;
    this.type = type;
    this.color = color;
    this.row = row;
    this.col = col;
    this.svg = svg;
  }

  possible_moves() {
    const Moves = FIGURE_RULES[this.name].moves;

    const possible_moves = [];
    Moves.forEach((move) => {
      let newRow = 0;
      let newCol = 0;
      if (this.color === "black") {
        newRow = this.row - move[0];
        newCol = this.col - move[1];
      } else {
        newRow = this.row + move[0];
        newCol = this.col + move[1];
      }
      if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
        possible_moves.push([newRow, newCol]);
      }
    });

    return possible_moves;
  }
}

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

function start_postion() {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.getElementById(`square-${row}-${col}`);

      // Mittlere vier Reihen überspringen
      if (row >= 2 && row <= 5) {
        continue;
      }

      let piece = null;
      let name = null;
      const color = row <= 1 ? "b" : "w";
      const figureColor = color === "b" ? "black" : "white";

      // Bauern
      if (row === 1 || row === 6) {
        piece = "p";
        name = "pawn";
      }

      // Hintere Figurenreihe
      if (row === 0 || row === 7) {
        if (col === 0 || col === 7) {
          piece = "r";
          name = "rook";
          name;
        } else if (col === 1 || col === 6) {
          piece = "n";
          name = "knight";
        } else if (col === 2 || col === 5) {
          piece = "b";
          name = "bishop";
        } else if (col === 3) {
          piece = "q";
          name = "queen";
        } else if (col === 4) {
          piece = "k";
          name = "king";
        }
      }

      // SVG erstellen
      const svg = document.createElement("img");
      svg.classList.add("piece");
      svg.src = `/static/images/${color}${piece}.svg`;

      // Figurenobjekt erstellen
      const figure = new Figure(piece, figureColor, row, col, svg, name);

      // Figur auf dem Feld speichern
      square.figure = figure;

      square.addEventListener("click", () => {
        const old_square = document.querySelectorAll(".possible-move");
        old_square.forEach((element) => {
          element.classList.remove("possible-move");
        });
        const possible_moves = square.figure.possible_moves();

        console.log(possible_moves);

        possible_moves.forEach((move) => {
          const new_square = document.getElementById(
            `square-${move[0]}-${move[1]}`,
          );

          new_square.classList.add("possible-move");
        });
      });
      square.appendChild(figure.svg);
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
