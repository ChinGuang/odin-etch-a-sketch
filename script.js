const ROW_COUNT = 16;
const COLUMN_COUNT = 16;

function createSquareBox() {
    const square = document.createElement("div");
    square.style.border = "1px solid black";
    square.style.width = '50px'
    square.style.height = '50px'
    return square;
}

function createRow() {
    const row = document.createElement("div");
    row.classList.add("row");
    for (let i = 0; i < COLUMN_COUNT; i++) {
        const square = createSquareBox();
        row.appendChild(square);
    }
    return row;
}

function createGrid() {
    const container = document.querySelector(".container");
    for (let i = 0; i < ROW_COUNT; i++) {
        const row = createRow();
        container.appendChild(row);
    }
}

createGrid();
