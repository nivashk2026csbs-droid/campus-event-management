const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const eventCards = document.querySelectorAll(".event-card");
const noResults = document.getElementById("noResults");
const message = document.getElementById("message");

function filterEvents() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  let visibleCount = 0;

  eventCards.forEach(card => {
    const cardText = card.textContent.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch = cardText.includes(searchText);
    const matchesCategory =
      selectedCategory === "All" || category === selectedCategory;

    const shouldShow = matchesSearch && matchesCategory;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterEvents);
categoryFilter.addEventListener("change", filterEvents);

document.querySelectorAll(".register-button").forEach(button => {
  button.addEventListener("click", () => {
    const eventName = button.closest(".event-card").querySelector("h3").textContent;

    message.textContent = `You registered for ${eventName}!`;
    message.classList.add("show");

    setTimeout(() => {
      message.classList.remove("show");
    }, 3000);
  });
});