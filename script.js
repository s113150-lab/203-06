document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const movesCountSpan = document.getElementById('moves-count');
    const restartBtn = document.getElementById('restart-btn');

    const emojis = ['🍎', '🍏', '🍑', '🍒', '🍊', '🍉', '🍇', '🍓'];
    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let lockBoard = false;

    function shuffle(array) {
        array.sort(() => 0.5 - Math.random());
    }

    function createBoard() {
        gameBoard.innerHTML = '';
        moves = 0;
        matchedPairs = 0;
        movesCountSpan.textContent = moves;
        flippedCards = [];
        lockBoard = false;

        const cardEmojis = [...emojis, ...emojis];
        shuffle(cardEmojis);

        cardEmojis.forEach(emoji => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.emoji = emoji;

            card.innerHTML = `
                <div class="card-face card-back"></div>
                <div class="card-face card-front">${emoji}</div>
            `;

            card.addEventListener('click', handleCardClick);
            gameBoard.appendChild(card);
        });
    }

    function handleCardClick(e) {
        if (lockBoard) return;
        const clickedCard = e.currentTarget;
        if (clickedCard === flippedCards[0]) return;

        clickedCard.classList.add('flipped');
        flippedCards.push(clickedCard);

        if (flippedCards.length === 2) {
            updateMoves();
            checkForMatch();
        }
    }

    function updateMoves() {
        moves++;
        movesCountSpan.textContent = moves;
    }

    function checkForMatch() {
        lockBoard = true;
        const [card1, card2] = flippedCards;

        if (card1.dataset.emoji === card2.dataset.emoji) {
            // Matched
            card1.classList.add('matched');
            card2.classList.add('matched');
            matchedPairs++;
            resetFlippedCards();
            checkWinCondition();
        } else {
            // Not a match
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                resetFlippedCards();
            }, 1000);
        }
    }

    function resetFlippedCards() {
        flippedCards = [];
        lockBoard = false;
    }

    function checkWinCondition() {
        if (matchedPairs === emojis.length) {
            setTimeout(() => {
                alert(`恭喜！你用了 ${moves} 步完成了游戏！`);
            }, 500);
        }
    }

    restartBtn.addEventListener('click', createBoard);

    // Initial game setup
    createBoard();
});
