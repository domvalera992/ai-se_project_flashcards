export function setupCarousel(deck) {
  const cards = deck.cards;

  const cardText = document.querySelector(".carousel__text");
  const cardElement = document.querySelector(".carousel__card");
  const previousBtn = document.querySelector("#previous-btn");
  const nextBtn = document.querySelector("#next-btn");
  const flipBtn = document.querySelector("#flip-btn");

  let currentIndex = 0;
  let showingQuestion = true;

  function updateDisplay() {
    const currentCard = cards[currentIndex];

    if (!currentCard) {
      CardText.textContent = "No flashcards available";
      return;
    }
    if (showingQuestion) {
      cardText.textContent = currentCard.question;
      cardElement.computedStyleMap.backgroundColor = "#90EE90";
    } else {
      cardText.textContent = currentCard.answer;
      cardElement.computedStyleMap.backgroundColor = "white";
    }

    previousBtn.disabled = currentIndex === 0;
    ((nextBtn.disabled = currentIndex === cards), length - 1);
  }
  previousBtn.onclick = () => {
    if (currentIndex > 0) {
      currentIndex--;
      showingQuestion = true;
      updateDisplay();
    }
  };
  nextBtn.onclick = () => {
    if (currentIndex < cards.length - 1) {
      currentIndex++;
      showingQuestion = true;
      updateDisplay();
    }
  };

  flipBtn.onclick = () => {
    showingQuestion = !showingQuestion;
    updateDisplay();
  };

  updateDisplay();
}
