let boardSize = 10;
let grid = [];
let selectedAmountOfMines = 10;
let isGameOver = false;
let revealedCellsCount = 0;

const board = document.getElementById('board');
const explosionSound = document.getElementById('gameOverSound');
const dialog = document.getElementById('dialog');

document.getElementById('startGame').addEventListener('click', () => {
    boardSize = parseInt(document.getElementById('boardSize').value)
    selectedAmountOfMines = parseInt(document.getElementById('mines').value)
    startGame()
});

function startGame() {
    isGameOver = false;
    revealedCellsCount = 0;
    grid = [];
    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${boardSize}, 30px)`;

    createBoard();
    placeMines();
    calculateNeibors();
}

function createBoard() {
    for (let row = 0; row <= boardSize - 1; row++) {
        let rowArray = [];
        for (let col = 0; col <= boardSize - 1; col++) {
            let cell = document.createElement('div');
            cell.classList.add('cell');

            const cellData = {
                element: cell,
                row: row,
                col: col,
                isMine: false,
                mineCount: 0,
                isRevealed: false,
                isFlagged: false
            }

            //TODO: Add event listener to cell
            cell.addEventListener('click', () => revealedCells(cellData));

            rowArray.push(cellData);
            board.appendChild(cell);
        }
        grid.push(rowArray);
    }
}

function placeMines() {
    let minesPlaced = 0;

    while (minesPlaced < selectedAmountOfMines) {
        const row = Math.floor(Math.random() * boardSize);
        const col = Math.floor(Math.random() * boardSize);

        if (!grid[row][col].isMine) {
            grid[row][col].isMine = true;
            minesPlaced++;
        }
    }
}

function calculateNeibors() {
    for (let row = 0; row <= boardSize - 1; row++) {
        for (let col = 0; col <= boardSize - 1; col++) {
            const cellData = grid[row][col];

            if (cellData.isMine) continue;

            let mineCount = 0;

            for (let r = -1; r <= 1; r++) {
                for (let c = -1; c <= 1; c++) {
                    const newRow = row + r;
                    const newCol = col + c;

                    if (newRow >= 0 && newRow < boardSize && newCol >= 0 && newCol < boardSize) {
                        if (grid[newRow][newCol].isMine) {
                            mineCount++;
                        }
                    }
                }
            }
            cellData.mineCount = mineCount;
        }
    }
}

function revealedCells(cellData) {
    if (isGameOver || cellData.isRevealed) return;

    const cell = cellData.element;

    if (cellData.isFlagged) {
        cellData.isFlagged = false;
        cell.classList.remove('flagged');
    }

    cellData.isRevealed = true;
    revealedCellsCount++;
    cell.classList.add('revealed');

    if (cellData.isMine) {
        isGameOver = true;
        explosionSound.play();
        revealAllMines();
        return
    }

    if (cellData.mineCount > 0) {
        cell.textContent = cellData.mineCount;
    }
}

function revealAllMines() {
    for (let row = 0; row <= boardSize - 1; row++) {
        for (let col = 0; col <= boardSize - 1; col++) {
            const cellData = grid[row][col];
            if (cellData.isMine) {
                cellData.element.classList.add('mine');
                cellData.element.classList.remove('revealed');
            }
        }
    }
}