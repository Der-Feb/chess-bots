
let rows = [1, 2, 3, 4, 5, 6, 7, 8];
let col = ["a", "b", "c", "d", "e", "f", "g", "h"];

function drawBoard() {
  if(alignment == 1) col = col.toReversed()
  
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const rowNdx = alignment == 1 ? 8-i : i+1;
      const colNdx = alignment == 1 ? 8-j : j+1;
  
      let isEven = ((rowNdx) + (colNdx)) % 2 === 0;
      isEven = alignment == 0 ? !isEven : isEven;
      
      const newSquare = document.createElement("div");
      newSquare.classList.add("square", isEven ? "square-odd" : "square-even");
      newSquare.dataset.square = `${col[colNdx]}${rows[rowNdx]}`;
      
      board.appendChild(newSquare);
  
      // label for the row
      if ((alignment == 0 && colNdx == 1) ||(alignment == 1 && colNdx == 8)) {
        const newLabel = document.createElement("p");
        newLabel.classList.add("label", isEven ? "label-dark" : "label-light", "row-label");
        newLabel.textContent = `${rows[rowNdx-1]}`;
  
        newSquare.appendChild(newLabel)
      }
  
      if ((alignment == 1 && rowNdx == 1) || (alignment == 0 && rowNdx == 8)) {
        const newLabel = document.createElement("p");
        newLabel.classList.add("label", isEven ? "label-dark" : "label-light", "column-label");
        newLabel.textContent = `${col[colNdx - 1]}`;
        
        newSquare.appendChild(newLabel)
      }
    }
  }  
}

drawBoard();