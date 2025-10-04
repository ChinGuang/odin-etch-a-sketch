let rowCount = 16;
let columnCount = 16;

const MAX_SIZE = 960;
const container = document.querySelector(".container");

function generateRandomRGBHex() {
    return Math.floor(Math.random() * 256);
}

function paint(e) {
    const [r, g, b] = [generateRandomRGBHex(), generateRandomRGBHex(), generateRandomRGBHex()]
    e.target.style.backgroundColor = `rgb(${r},${g},${b})`;
    e.target.style.filter = `brightness(${100 - ++e.target.dataset.darkness * 10}%)`
}

function createSquareBox() {
    const square = document.createElement("div");
    square.style.border = "1px solid black";
    const totalBorderSize = 1 * 2 * rowCount;
    const maxSizeExcludeBorder = MAX_SIZE - (totalBorderSize)
    square.style.width = `${maxSizeExcludeBorder / columnCount}px`
    square.style.height = `${maxSizeExcludeBorder / rowCount}px`
    square.dataset.darkness = 0;
    square.addEventListener('mouseover', paint);
    return square;
}

function createRow() {
    const row = document.createElement("div");
    row.classList.add("row");
    for (let i = 0; i < columnCount; i++) {
        const square = createSquareBox();
        row.appendChild(square);
    }
    return row;
}

function createGrid() {
    for (let i = 0; i < rowCount; i++) {
        const row = createRow();
        container.appendChild(row);
    }
}

function clearGrid() {
    container.replaceChildren();
}

createGrid();
const changeSizeButton = document.querySelector("#change-size");
changeSizeButton.addEventListener('click', (e) => {
    const input = prompt("Please input a new size (Max: 100)");
    const newSize = +input;
    if (!Number.isInteger(newSize) || newSize > 100 || newSize <= 0) {
        alert("Please input size from range 1 to 100");
        return;
    }
    rowCount = newSize;
    columnCount = newSize;
    clearGrid();
    createGrid();
})
