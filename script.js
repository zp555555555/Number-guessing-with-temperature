alert("Guess the Random Number!")

let start = parseInt(prompt("What's the starting range? (Default: 0)", 0))
let end = parseInt(prompt("What's the ending range? (Default: 100)", 100))

let randomNumber = Math.floor(Math.random() * (end - start)) + start;

let input = prompt("Random number generated. What's your guess?")
let count = 1;

while (true){

    if (input == ""){
        let exit = prompt("No input made. Do you want to exit?")
        if (exit == 'yes' || exit == 'y'){
            break
        }
        input = prompt("What's your guess?")
        continue
    }

    let guess = parseInt(input)

    if (guess == randomNumber){
        alert("Congrats, you found the number! The number was: " + randomNumber + ". \nYour number of guesses: " + count)
        break
    } else if (guess <= randomNumber + 1 && guess >= randomNumber - 1){
        input = prompt("You are boiling! What's your new guess?")
    } else if (guess <= randomNumber + 5 && guess >= randomNumber - 5){
        input = prompt("You are hot. What's your new guess?")
    } else if (guess <= randomNumber + 15 && guess >= randomNumber - 15) {
        input = prompt("You are warm. What's your new guess?")
    } else if (guess <= randomNumber + 30 && guess >= randomNumber - 30) {
        input = prompt("You are cooler. What's your new guess?")
    } else {
        input = prompt("You are cold. What's your new guess?")
    }
    count++
}

//fixes the infinite while loop by checking the input