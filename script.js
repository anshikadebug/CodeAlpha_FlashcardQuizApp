const starterCards = [
  { question: "What is HTML used for?", answer: "HTML structures content on a web page." },
  { question: "What does CSS control?", answer: "CSS controls the visual styling and layout of a page." },
  { question: "What is local storage?", answer: "A browser storage area that keeps data after refresh." }
];

let cards = JSON.parse(localStorage.getItem("flashcards")) || starterCards;
let currentIndex = 0;
let showingAnswer = false;

const cardCounter = document.getElementById("cardCounter");
const cardLabel = document.getElementById("cardLabel");
const cardText = document.getElementById("cardText");
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const cardForm = document.getElementById("cardForm");
const showBtn = document.getElementById("showBtn");

function saveDeck() {
  localStorage.setItem("flashcards", JSON.stringify(cards));
}

function renderCard() {
  if (cards.length === 0) {
    cards = [{ question: "Add your first question", answer: "Its answer will appear here." }];
    currentIndex = 0;
  }

  const card = cards[currentIndex];
  cardCounter.textContent = `Card ${currentIndex + 1} of ${cards.length}`;
  cardLabel.textContent = showingAnswer ? "Answer" : "Question";
  cardText.textContent = showingAnswer ? card.answer : card.question;
  showBtn.textContent = showingAnswer ? "Show Question" : "Show Answer";
  questionInput.value = card.question;
  answerInput.value = card.answer;
}

document.getElementById("prevBtn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  showingAnswer = false;
  renderCard();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % cards.length;
  showingAnswer = false;
  renderCard();
});

showBtn.addEventListener("click", () => {
  showingAnswer = !showingAnswer;
  renderCard();
});

cardForm.addEventListener("submit", (event) => {
  event.preventDefault();
  cards[currentIndex] = {
    question: questionInput.value.trim(),
    answer: answerInput.value.trim()
  };
  saveDeck();
  showingAnswer = false;
  renderCard();
});

document.getElementById("newBtn").addEventListener("click", () => {
  cards.push({ question: "New question", answer: "New answer" });
  currentIndex = cards.length - 1;
  showingAnswer = false;
  saveDeck();
  renderCard();
});

document.getElementById("deleteBtn").addEventListener("click", () => {
  cards.splice(currentIndex, 1);
  currentIndex = Math.max(0, currentIndex - 1);
  showingAnswer = false;
  saveDeck();
  renderCard();
});

renderCard();
