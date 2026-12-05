const board = document.getElementById("board");
const myPiece = "white";

// or 0 view for black
// use it to flip the board
const alignment = myPiece == "white" ? 1 : 0

let boardInitState = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";