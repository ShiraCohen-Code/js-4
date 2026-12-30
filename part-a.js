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
        if (typeof obj[key] !== "function")
        {
            console.log(`${key}: ${obj[key]}`);
            counterVariable++;
        }
    }
    console.log(`יש ${counterVariable} שדות של נתונים`);
}

printDetails(hangman);

