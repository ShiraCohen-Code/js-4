// 1ב
class GameInfo {
    constructor(title, emoji, lesson, link) {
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


// ב2
const catalog = [
    new GameInfo("משחק ניחושים", "🔢", 1, "https://shiracohen-code.github.io/js-1/part-c.html"),
    new GameInfo("משחק ניחושים משודרג", "🔟", 1, "https://shiracohen-code.github.io/js-1/part-d.html"),
    new GameInfo("איש תלוי", "🔤", 3, "https://shiracohen-code.github.io/js-3/"),
    new GameInfo("איש תלוי משודרג", "🔠", 3, "https://shiracohen-code.github.io/js-3-2/"),
];

function fromLesson(list, lesson) {
    const newCatalog = [];
    for (const game of list) {
        if (game.isFromLesson(lesson))
            newCatalog.push(game);
    }
    return newCatalog;
}


const ALL = 0;
function render(list, selected) {
    let string = "";

    for (const game of list) {
        string += game.card();
    }

    document.body.innerHTML = `
        <h1>המשחקים שלי</h1>
        <p class="subtitle">כל המשחקים שבניתי בשיעורי JS</p>
        <div class="filters">
            <button class="${selected === ALL ? 'active' : ''}"  onclick="showLesson(ALL) ">הכל</button>
            <button class="${selected === 1 ? 'active' : ''}"  onclick="showLesson(1) ">שיעור 1</button>
            <button class="${selected === 3 ? 'active' : ''}"  onclick="showLesson(3) ">שיעור 3</button>
        </div>  
        <div class="games">${string}</div>
        
    `;
}

function showLesson(n) {
    if (n === ALL)
        render(catalog, n);
    else
        render(fromLesson(catalog, n), n);
}

showLesson(3);
