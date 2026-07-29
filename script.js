const container = document.getElementById('grid-container');
const GRID_SIZE = 16;
const TOTAL_SQUARES = GRID_SIZE ** 2;

function createGrid() {
    container.replaceChildren();

    for(let i = 0; i < TOTAL_SQUARES; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');

        square.addEventListener('mouseover', () => {
            square.classList.add('active');
        });

        container.appendChild(square);
    }
}

createGrid();