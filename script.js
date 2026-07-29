const container = document.getElementById('grid-container');
const resetBtn = document.getElementById('reset-btn');

function createGrid(squaresPerSide = 16) {
    container.replaceChildren();

    const squareSizePercent = 100 / squaresPerSide;
    const totalSquares = squaresPerSide * squaresPerSide;

    for(let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');

        square.style.flex = `0 0 ${squareSizePercent}%`;
        square.style.height = `${squareSizePercent}%`;

        square.addEventListener('mouseover', () => {
            square.classList.add('active');
        });

        container.appendChild(square);
    }
}

resetBtn.addEventListener('click', () => {
    let userInput = prompt('Enter the number of squares per side (Max 100):', '16');
    if(userInput === null) {
        return;
    }

    let size = parseInt(userInput, 10);

    if(isNaN(size) || size <= 0 || size > 100) {
        alert('Invalid input! Please enter a number between 1 and 100.');
    }else {
        createGrid(size);
    }
});

createGrid(16);