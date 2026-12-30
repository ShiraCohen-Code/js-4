// א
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
