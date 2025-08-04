let randomNumber;
let guesses;
let isGuessing = true;
let isPlaying = true;

startGame();

function startGame() {
  randomNumber = Math.floor(Math.random() * 10) + 1;
  document.getElementById("demo").innerHTML = `(#${randomNumber})`;
  guesses = 0;
  isGuessing = true;

  document.getElementById("feedback").textContent = "";
  document.getElementById("guessCount").textContent = "";
  document.getElementById("guessInput").value = "";
  document.getElementById("playAgainInput").value = "";
  document.getElementById("playAgainSection").style.display = "none";
  document.getElementById("playAgainError").textContent = "";

  document.getElementById("guessInput").disabled = false;
}

function checkGuess() {
  if (!isGuessing) return;

  const userGuess = parseInt(document.getElementById("guessInput").value);
  const feedback = document.getElementById("feedback");
  const guessCount = document.getElementById("guessCount");

  guesses++;

  if (isNaN(userGuess) || userGuess < 1 || userGuess > 10) {
    feedback.textContent = "Please enter a valid number between 1 and 10.";
    return;
  }

  if (userGuess > randomNumber) {
    feedback.textContent = "Your guess is too high. Guess again.";
  } else if (userGuess < randomNumber) {
    feedback.textContent = "Your guess is too low. Guess again.";
  } else {
    feedback.textContent = "Your guess is correct.";
    guessCount.textContent = `You made ${guesses} guess(es).`;

    isGuessing = false;
    document.getElementById("guessInput").disabled = true;
    document.getElementById("playAgainSection").style.display = "block";
  }
}

function playAgain() {
  const userResponse = document
    .getElementById("playAgainInput")
    .value.trim()
    .toLowerCase();
  const error = document.getElementById("playAgainError");

  if (userResponse === "yes") {
    startGame();
  } else if (userResponse === "no") {
    error.style.color = "green";
    error.textContent = "Thanks for playing!";
    document.getElementById("playAgainSection").style.display = "none";
  } else {
    error.textContent = "Please enter 'yes' or 'no'.";
  }
}
