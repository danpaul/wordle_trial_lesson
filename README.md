# World Game Assignment

## About

This is a simple Wordle game assignment. Some of the application has been written but you must finish and fix it.

To run the application, simple open the index.html with your browser.

## Assignments

### Assignment 1 - Check for exactly 5 letters

Add a check that makes sure the player enters exactly five letters
If not, show a clear error message and do not validate the guess

Tip 1: In the handleGuess() function, you should check whether the length of the entered word (guess) is 5; if it is not (!== 5), stop handleGuess() using a break;
Tip 2: You can show an error message using: message.textContent = "…";

### Assignment 2 - Choose your own colors

The basic version uses green for correct letters and grey for wrong letters
In style.css change the colors of the classes correct and wrong to any colors you like
Make sure they are easy to see

Tip: Search in the style.css file for the rules with .correct and .wrong

### Assignment 3 - Change the number of rows

The game currently allows 6 attempts, change this into 5 (in script.js)
Also create a constant ‘numberOfLetters’ for the number of letters (5); there are two places in the JS code where 5 is hardcoded—change those to numberOfLetters

Tip: Look at the maxRows constant to see how to create and use a constant

### Assignment 4 - Change the secret word

In script.js there is a secret word the player must guess
Replace this word with any five-letter word of your choice

Tip: In script.js, look for the line with “const secret = …”

### Assignment 5 - Add yellow letters (correct letter, wrong position)

In style.css create a new class called “misplaced” and give it a yellow background
Update the logic in script.js so letters that exist in the secret word but at the wrong position become yellow

Tip: Add an “else if (…)” statement (in script.js) between .add(“correct”) and .add(“wrong”)

### Assignment 6 - Track wrong letters

Add a section in index.html where you display all letters that are not in the secret word

Keep a list of wrong letters in script.js and update it after each guess

Show the list on the page

### Assignment 7 - Pick a random word

Create a list of five letter words at the top of script.js
Use Math.random to pick a random word from the list when the game starts

Tip: you can create an array like this: const words = [“word1”, “word2”, “word3”];
You can optionally use ChatGPT with the following promp: create a JavaScript method pickRandomWord that uses a (global) words array and returns a random word from it

### Assignment 8 - Make sure you can start typing immediately

If you start the program now, you first have to click on the input field with your mouse to type a word
Look at the code and think about how you can set the focus on the input field immediately (as if you had clicked on it)

Tip: you need the guessInput field

### Assignment 9 - Enter the word with the Enter key

Make Enter submit a guess, so you don’t have to keep clicking the Check button

Tip: you need an additional EventListener that calls ‘handleGuess’

### Assignment 10 - Create a New Game button

Add a button that restarts the game completely

It must :

- choose a new random word
- reset the grid
- clear the input field

## Extra functionalities

Make the ‘pickRandomWord’ function always return a different word (from the current one)
The assignment of misplaced to letters is not correct (if a letter appears only once in the word to be guessed, it can only be misplaced once)
