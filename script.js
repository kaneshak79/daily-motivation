const quotes = [
  "Believe in yourself and all that you are.",
  "You are capable of amazing things.",
  "Don’t watch the clock; do what it does. Keep going.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Push yourself, because no one else is going to do it for you."
];

const quoteElement = document.getElementById("quote");
const button = document.getElementById("newQuoteBtn");

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  quoteElement.textContent = randomQuote;
});
