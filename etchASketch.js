const container = document.querySelector(".container");
const resetButton = document.querySelector(".reset");

const gridWidth = 640;
const squareBorderSize = 1;
const gridMin = 1;
const gridMax = 100;

function generateNewGrid() {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
    let gridSize = prompt("Enter a number of squares per side for the grid between " + gridMin + " and " + gridMax, "16");
    if (gridSize >= gridMin && gridSize <= gridMax) {
        for (let i = 0; i < gridSize * gridSize; i++) {
            const square = document.createElement("div");
            square.className = "square";
            let squarePadding = (gridWidth / (gridSize * 2)) - (squareBorderSize);
            square.style.padding = squarePadding + "px";
            square.addEventListener("mouseover", () => {
                square.style.background = "blue";
            });
            container.appendChild(square);
        }
    }
}

resetButton.addEventListener("click", generateNewGrid);
resetButton.textContent = "Generate a new grid"

generateNewGrid();