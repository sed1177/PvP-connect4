//connect 4
// took inspiration from.... my tictac toe project! 

const rows = 9
const columns = 10

// game board
let board = []
let currentPlayer = "O"
let gameOver = false

// create blank board in memory
function createBoard() {
  board = []
  for (let r = 0; r < rows; r++) {
    board[r] = Array(columns).fill("")
  }
}

// create the clickable grid on the page
function createBoardHTML() {
  const boardDiv = document.getElementById("board")
  boardDiv.innerHTML = ""

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {

      const cell = document.createElement("div")
      cell.classList.add("cell")
      cell.dataset.row = r
      cell.dataset.col = c

      cell.addEventListener("click", () => dropPiece(c))
      boardDiv.appendChild(cell)
    }
  }
}

// place a piece in the lowest empty row of that column
function dropPiece(col) {
  if (gameOver) return

  for (let r = rows - 1; r >= 0; r--) {
    if (board[r][col] === "") {

      // fill the piece
      board[r][col] = currenetPlayer
      renderBoard()

      // if a player has won
      if (checkIfPlayerWon()) {
        document.getElementById("turn-text").innerText =
        `Player ${currentPlayer} WINS! 🎉`
        gameOver = true
        return // return nothing
      }

      currentPlayer = currentPlayer === "O" ? "X" : "O"
      document.getElementById("turn-text").innerText =
      `Player ${currentPlayer}'s Turn`

      return
    }
  }
}

// update HTML board based on board[][] array
function renderBoard() {
  document.querySelectorAll(".cell").forEach(cell => {
    const r = cell.dataset.row
    const c = cell.dataset.col
    cell.innerText = board[r][c]
  })
}

// check for 4 in a row in any direction
function checkIfPlayerWon() {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {

      let p = board[r][c]
      if (!p) continue

      if (c + 3 < columns &&
        p === board[r][c+1] &&
        p === board[r][c+2] &&
        p === board[r][c+3]) return true

      if (r + 3 < rows &&
        p === board[r+1][c] &&
        p === board[r+2][c] &&
        p === board[r+3][c]) return true

      if (r + 3 < rows && c + 3 < columns &&
        p === board[r+1][c+1] &&
        p === board[r+2][c+2] &&
        p === board[r+3][c+3]) return true

      if (r + 3 < rows && c - 3 >= 0 &&
        p === board[r+1][c-1] &&
        p === board[r+2][c-2] &&
        p === board[r+3][c-3]) return true
    }
  }

  return false
}

// reset board and UI
document.getElementById("reset-btn").addEventListener("click", () => {
  // creates the board
  createBoard()
  // renders the board to the ui
  renderBoard()
  // starts with p;ayer O as always
  currentPlayer = "O"
  // game isn't over so we set it to false
  gameOver = false
  document.getElementById("turn-text").innerText = "Player O's Turn"
})

// callbacks
createBoard()
createBoardHTML()
renderBoard()
