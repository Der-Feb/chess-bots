// using FEN Notation
//  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
function parseBoardState(boardState) {
  const parts = boardState.split(/[\ ]+/)[0].split(/[\/]+/);
  let state = Array.from({ length: rows.length }, () => new Array);

  for (let i = 0; i < parts.length; i++) {
    let row = parts[i];
    for (let j = 0; j < row.length; j++) {
      let cell = row[j];
      if (Number.isFinite(Number(cell))) {
        state[i].push(...Array(Number(cell)).fill(""));
      } else {
        state[i].push(...cell)
      }
    }
  }

  return state;
}

// enter the abbreviation
function choosePiece(abv) {
  if (abv == "") {
    return "space"
  } else if (abv == 'r') {
    return"black rook";
  } else if (abv == 'R') {
    return"white rook";
  } else if (abv == "n") {
    return"black knight";
  } else if (abv == "N") {
    return"white knight";
  } else if (abv == "b") {
    return"black bishop";
  } else if (abv == "B") {
    return"white bishop";
  } else if (abv == "q") {
    return"black queen";
  } else if (abv == "Q") {
    return"white queen";
  } else if (abv == "k") {
    return"black king";
  } else if (abv == "K") {
    return"white king";
  } else if (abv == "p") {
    return"black pawn";
  } else if (abv == "P") {
    return"white pawn";
  } else {
    throw error("Invalid piece");
  }
}

function drawPieces() {
  const state = parseBoardState(boardInitState);
  console.log(state);

  for (let i = 0; i < state.length; i++) {
    for (let j = 0; j < state[i].length; j++) {
      let squareState = choosePiece(state[i][j]);
      if (squareState == "space") continue;

      const [color, piece] = squareState.split(/[\s/]+/);
      if (!color || !piece) continue;

      const newPiece = document.createElement("img");
      newPiece.classList.add("piece", color === "white" ? "white-piece" : "black-piece");
      newPiece.src = `assets/${color}-${piece}.webp`;

      console.log(i, j);
      const square = document.querySelector(`[data-square="${cols[7-j]}${rows[7-i]}"]`);
      square.appendChild(newPiece);
    }
  }
}

drawPieces()

function saveBoardState() {}
