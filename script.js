const container = document.getElementById('grid-container');
const resetBtn = document.getElementById('reset-btn');

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(squaresPerSide = 16) {
    container.replaceChildren();

    const squareSizePercent = 100 / squaresPerSide;
    const totalSquares = squaresPerSide * squaresPerSide;

    for(let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');

        square.style.flex = `0 0 ${squareSizePercent}%`;
        square.style.height = `${squareSizePercent}%`;

        let passes = 0;

        square.addEventListener('mouseover', () => {
            if(passes === 0) {
                square.style.backgroundColor = getRandomColor();
                square.style.borderColor = 'transparent';
            } 

            if(passes < 10) {
                passes++;
            }

            const brightness = 100 - (passes * 10);
            square.style.filter = `brightness(${brightness}%)`;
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