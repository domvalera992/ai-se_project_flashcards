import { decks, getDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { setupCarousel } from "./carousel.js";

const deckTemplate = document.querySelector("#deck-template");
const decklist = document.querySelector(".decks__list");

function createDeckEl(item) {
  const deckEl = deckTemplate.content.querySelector(".deck").cloneNode(true);

  const titleEl = deckEl.querySelector(".deck__title");
  const countEl = deckEl.querySelector(".deck__count");
  const deleteBtn = deckEl.querySelector(".deck__delete-btn");

  titleEl.textContent = item.name;
  countEl.textContent = `${item.cards.length} cards`;
  deckEl.classList.add(`deck_color_${hexToString(item.color) || "green"}`);

  deleteBtn.addEventListener("click", (event) => {
    event.stopPropagation();

    const deckIndex = decks.findIndex((deck) => deck.id === item.id);

    if (deckIndex !== -1) {
      decks.splice(deckIndex, 1);
    }

    deckEl.remove();
  });

  deckEl.addEventListener("click", (event) => {
    console.log("Deck clicked:", item.id);
    window.location.hash = `#carousel/${item.id}`;
  });

  return deckEl;
}

function renderDeckEl(item) {
  const deckEl = createDeckEl(item);
  decklist.append(deckEl);
}

function renderHomeView() {
  const homeSection = document.querySelector(".decks");
  const carouselSection = document.querySelector("#carousel-view");
  const notFoundSection = document.querySelector("#not-found-view");

  homeSection.style.display = "block";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";

  decklist.innerHTML = "";
  decks.forEach(renderDeckEl);

  document.querySelector("#not-found-view").style.display = none;
}

function renderCarouselView(deck) {
  const homeSection = document.querySelector(".decks");
  const carouselSection = document.querySelector("#carousel-view");
  const notFoundSection = document.querySelector("#not-found-view");

  homeSection.style.display = "none";
  carouselSection.style.display = "block";
  notFoundSection.style.display = "none";

  setupCarousel(deck);

  document.querySelector("#not-found-view").style.display = none;
}

function renderNotFoundView() {
  const homeSection = document.querySelector(".decks");
  const carouselSection = document.querySelector("#carousel-view");
  const notFoundSection = document.querySelector("#not-found-view");

  homeSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "block";

  console.log("Deck not found");
}

function router() {
  const hash = window.location.hash;

  if (hash.startsWith("#carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (deck) {
      renderCarouselView(deck);
    } else {
      renderNotFoundView();
    }
  } else {
    renderHomeView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
