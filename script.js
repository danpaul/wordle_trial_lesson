// === Game settings ===
//const secret = "GHOST";   // assignment 4 (changed APPLE to GHOST)
const maxRows = 5; // assignment 3 (changed from 6 to 5)
const numberOfLetters = 5; // assignment 3 (make a constant for 'number of letters')

// assignment 7: added a word list for random words
const words = ["APPLE", "BREAD", "WATER", "CHAIR", "HOUSE", "PLANT", "MOUSE"];

let secret = pickRandomWord();
let currentRow = 0;

// Assignment 6: track wrong letters to show them
const wrongLettersSet = new Set();

// === Build the grid (5 rows, 5 columns) ===
const grid = document.getElementById("grid");

for (let r = 0; r < maxRows; r++) {
  const row = document.createElement("div");
  row.classList.add("row");

  for (let c = 0; c < numberOfLetters; c++) {
    // assignment 3
    const cell = document.createElement("div");
    cell.classList.add("cell");
    row.appendChild(cell);
  }

  grid.appendChild(row);
}

// === Elements for input and feedback ===
const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
// assignment 10: add new game button
const newGameBtn = document.getElementById("newGameBtn");
const message = document.getElementById("message");
// assignment 6: add wrongLettersEl
const wrongLettersEl = document.getElementById("wrongLetters");

// Click on the button => process guess
checkBtn.addEventListener("click", handleGuess);

// assignment 8: focus input at start
guessInput.focus();

// assignment 10: "New Game" button => start a new game
newGameBtn.addEventListener("click", startNewGame);

// assignment 9: submit with Enter key
document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    handleGuess();
  }
});

// assignment 7: pick random word from the list
function pickRandomWord() {
  const index = Math.floor(Math.random() * words.length);
  return words[index];
}

// === Main logic: check a guess ===
function handleGuess() {
  // If the game is over, do nothing
  if (currentRow >= maxRows) {
    return;
  }

  // Get input and convert to uppercase
  let guess = guessInput.value.trim().toUpperCase();

  // assignment 1
  if (guess.length !== numberOfLetters) {
    // assignment 3
    message.textContent = "You must enter exactly 5 letters.";
    return;
  }

  const rows = document.querySelectorAll(".row");
  const row = rows[currentRow];
  const cells = row.querySelectorAll(".cell");

  // GREEN (correct), YELLOW (misplaced) or GRAY (wrong)
  for (let i = 0; i < numberOfLetters; i++) {
    // assignment 3
    const letter = guess[i];
    cells[i].textContent = letter;

    if (letter === secret[i]) {
      cells[i].classList.add("correct");
    } else if (secret.includes(letter)) {
      // assignment 5: added misplaced (yellow) letters
      cells[i].classList.add("misplaced");
    } else {
      cells[i].classList.add("wrong");

      // assignment 6: remember wrong letters
      wrongLettersSet.add(letter);
    }
  }

  // assignment 6: update wrong letters display
  updateWrongLettersDisplay();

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

// assignment 10: start a completely new game with a new random word
function startNewGame() {
  currentRow = 0;
  secret = pickRandomWord(); // always pick a NEW random word
  message.textContent = "";
  wrongLettersSet.clear();
  wrongLettersEl.textContent = "";

  // reset the grid
  resetGrid();

  // reset input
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

// assignment 6: update visible wrong letters
function updateWrongLettersDisplay() {
  const letters = Array.from(wrongLettersSet).sort();
  wrongLettersEl.textContent = letters.join(" ");
}
