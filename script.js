alert("Guess the Random Number!")

let start = parseInt(prompt("What's the starting range? (Default: 0)", 0))
let end = parseInt(prompt("What's the ending range? (Default: 100)", 100))

let randomNumber = Math.floor(Math.random() * (end - start)) + start;

let guess = parseInt(prompt("Random number generated. What's your guess?"))
let count = 1;

while (guess != randomNumber){
    if (guess <= randomNumber + 1 && guess >= randomNumber - 1){
        guess = parseInt(prompt("You are boiling! What's your new guess?"))
    } else if (guess <= randomNumber + 5 && guess >= randomNumber - 5){
        guess = parseInt(prompt("You are hot. What's your new guess?"))
    } else if (guess <= randomNumber + 15 && guess >= randomNumber - 15) {
        guess = parseInt(prompt("You are warm. What's your new guess?"))
    } else if (guess <= randomNumber + 30 && guess >= randomNumber - 30) {
        guess = parseInt(prompt("You are cooler. What's your new guess?"))
    } else {
        guess = parseInt(prompt("You are cold. What's your new guess?"))
    }
    count++
}

alert("Congrats, you found the number! The number was: " + randomNumber + ". \nYour number of guesses: " + count)


// Note when you are guessing within the while loop, refreshing page won't restart the page because the javascript hasn't fully loaded yet
    // Need to copy and paste the link in a new tab to restart.