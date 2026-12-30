// 1ב
class GameInfo {
    constructor(lesson, emoji, title, link) {
        this.lesson = lesson;
        this.emoji = emoji;
        this.title = title;
        this.link = link;
        this.addedAt = new Date();
    }


    describe() {
        return `${this.title} | שיעור ${this.lesson} ${this.emoji}`;
    }


    isFromLesson(lesson) {
        return (this.lesson === lesson);
    }

    card() {
        return `
            <div class="game-card">
                <div class="game-icon">${this.emoji}</div>
                <h2>${this.title}</h2>
                <span class="badge">שיעור ${this.lesson}</span>
                <span class="date">${this.addedAt.toLocaleDateString("he-IL")}</span>
                <a href="${this.link}" class="play">למשחק</a>
            </div>
        `;
    }
}
