const choices = {
    'r': -1,
    'p': 0,
    's': 1
};

const names = {
    '-1': "Rock",
    '0': "Paper",
    '1': "Scissors"
};

function play(userInput) {
    const userChoice = choices[userInput];
    const computerChoice = [-1, 0, 1][Math.floor(Math.random() * 3)];

    document.getElementById("userChoice").innerText = names[userChoice];
    document.getElementById("computerChoice").innerText = names[computerChoice];

    const diff = computerChoice - userChoice;

    let outcome = "";

    if (userChoice === computerChoice) {
        outcome = "It's a Draw!";
    } else if (diff === -1 || diff === 2) {
        outcome = "🎉 You Win!";
    } else if (diff === 1 || diff === -2) {
        outcome = "😞 You Lose!";
    } else {
        outcome = "Error in game logic!";
    }

    document.getElementById("outcome").innerText = outcome;
}
