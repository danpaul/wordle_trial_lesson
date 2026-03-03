// === Game settings ===
const secret = "APPLE"; // FIXED secret word (later: random from an array)
const maxRows = 6;
let currentRow = 0;

// === Build the grid (6 rows, 5 columns) ===
const grid = document.getElementById("grid");

for (let r = 0; r < maxRows; r++) {
  const row = document.createElement("div");
  row.classList.add("row");

  for (let c = 0; c < 5; c++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    row.appendChild(cell);
  }

  grid.appendChild(row);
}

// === Elements for input and feedback ===
const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");

// Click on the button => process guess
checkBtn.addEventListener("click", handleGuess);

// === Main logic: check a guess ===
function handleGuess() {
  // If the game is over, do nothing
  if (currentRow >= maxRows) {
    return;
  }

  // Get input and convert to uppercase
  let guess = guessInput.value.trim().toUpperCase();

  const rows = document.querySelectorAll(".row");
  const row = rows[currentRow];
  const cells = row.querySelectorAll(".cell");

  // For now: only GREEN (correct) or GRAY (wrong)
  for (let i = 0; i < 5; i++) {
    const letter = guess[i];
    cells[i].textContent = letter;

    if (letter === secret[i]) {
      cells[i].classList.add("correct");
    } else {
      cells[i].classList.add("wrong");
    }
  }

  // Check if the whole word is correct
  if (guess === secret) {
    message.textContent = "Congratulations, you guessed the word!";
    currentRow = maxRows; // block further input
  } else {
    currentRow++;

    if (currentRow >= maxRows) {
      message.textContent = `Game over! The word was: ${secret}.`;
    } else {
      message.textContent = "Not correct, try again.";
    }
  }

  // Clear input and focus for the next guess
  guessInput.value = "";
  guessInput.focus();
}

function resetGrid() {
  const rows = document.querySelectorAll(".row");
  rows.forEach((row) => {
    const cells = row.querySelectorAll(".cell");
    cells.forEach((cell) => {
      cell.textContent = "";
      cell.classList.remove("correct", "misplaced", "wrong");
    });
  });
}
