// א
// א1
const hangman = {
    title: "איש תלוי",
    emoji: "🔤",
    lesson: 3,
    plays: 0,

    describe() {
        return `${this.title} | שיעור ${this.lesson} ${this.emoji} `;
    },

    play() {
        this.plays += 1;
        return this.plays;
    }
}

console.log(hangman.describe());
hangman.play();
console.log(hangman.play());
console.log("------------------------------------------");

// א2
function withTitle(game, title) {
    const newObject = {
        ...game,
        title: title
    }
    return newObject;
}

const upgraded = withTitle(hangman, "איש תלוי משודרג");

console.log(upgraded.describe());
console.log(hangman.describe());

console.log(upgraded === hangman);//יודפס false
console.log("------------------------------------------");

// א3
function printDetails(obj) {
    let counterVariable = 0;
    for (const key in obj) {
        if (typeof obj[key] !== "function") {
            console.log(`${key}: ${obj[key]}`);
            counterVariable++;
        }
    }
    console.log(`יש ${counterVariable} שדות של נתונים`);
}

printDetails(hangman);
console.log("------------------------------------------");

// א4
const games = [
    { lesson: 1, title: "משחק ניחושים", minutes: 35 },
    { lesson: 2, title: "משחק ניחושים משודרג", minutes: 25 },
    { lesson: 3, title: "איש תלוי", minutes: 40 },
    { lesson: 4, title: "איש תלוי משודרג", minutes: 30 }
];

const LONG_MINUTES = 35;
let sumMinutes = 0, maxMinutes = 0, longestGame = "", counterGames = 0;
for (const game of games) {
    sumMinutes += game.minutes;
    if (game.minutes > maxMinutes) {
        maxMinutes = game.minutes;
        longestGame = game.title;
    }
    if (game.minutes >= LONG_MINUTES)
        counterGames++;
}

console.log(sumMinutes);
console.log(longestGame);
console.log(counterGames);
