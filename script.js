const memes = [
    "https://i.imgflip.com/1bij.jpg", // Drake
    "https://i.imgflip.com/26am.jpg", // Distracted Boyfriend
    "https://i.imgflip.com/30b1gx.jpg", // Woman Yelling at Cat
    "https://i.imgflip.com/1ur9b0.jpg"  // Expanding Brain
];

let gameBoard = document.getElementById("gameBoard");
let moves = 0;
let flippedCards = [];
let matchedPairs = 0;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    gameBoard.innerHTML = "";
    const cards = shuffle([...memes, ...memes]);

    cards.forEach(meme => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">❓</div>
                <div class="card-back">
                    <img src="${meme}">
                </div>
            </div>
        `;

        card.addEventListener("click", () => flipCard(card, meme));
        gameBoard.appendChild(card);
    });
}

function flipCard(card, meme) {
    if (flippedCards.length < 2 && !card.classList.contains("flip")) {
        card.classList.add("flip");
        flippedCards.push({card, meme});

        if (flippedCards.length === 2) {
            moves++;
            document.getElementById("moves").innerText = moves;
            checkMatch();
        }
    }
}

function checkMatch() {
    const [first, second] = flippedCards;

    if (first.meme === second.meme) {
        matchedPairs++;
        flippedCards = [];

        if (matchedPairs === memes.length) {
            setTimeout(() => {
                document.getElementById("winScreen").classList.remove("hidden");
            }, 500);
        }
    } else {
        setTimeout(() => {
            first.card.classList.remove("flip");
            second.card.classList.remove("flip");
            flippedCards = [];
        }, 1000);
    }
}

function restartGame() {
    moves = 0;
    matchedPairs = 0;
    flippedCards = [];
    document.getElementById("moves").innerText = 0;
    document.getElementById("winScreen").classList.add("hidden");
    createBoard();
}

createBoard();
