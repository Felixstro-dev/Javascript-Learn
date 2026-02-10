let numbertoguess = Math.round(Math.random() * 100);
let attemps = 0;


function guess() {
    let usernumber = document.getElementById("guess").value;
    attemps++;
    if (usernumber == numbertoguess) {
        document.getElementById("text").innerHTML = "Congratulations! You guessed the number!";
        const jsConfetti = new JSConfetti()

        jsConfetti.addConfetti()
        attemps = 0; // Reset attempts for a new game
        numbertoguess = Math.round(Math.random() * 100); // Generate a new number to guess
    } else if (usernumber < numbertoguess) {
        
        document.getElementById("text").innerHTML = "Your guess is too low!";
    } else {
        
        document.getElementById("text").innerHTML = "Your guess is too high!";
    }
}

function updateAttempts() {
    document.getElementById("attempts").innerHTML = attemps;
}

document.getElementById("submit").addEventListener("click", function(event) {
    event.preventDefault(); // Verhindere das Neuladen der Seite
    guess();
    updateAttempts();
});