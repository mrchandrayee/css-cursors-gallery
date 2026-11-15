const search = document.getElementById("search");
const grid = document.getElementById("cursorGrid");
const cards = [...grid.querySelectorAll(".cursor-card")];
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const toast = document.getElementById("toast");
let toastTimer;

function filterCards() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const match = card.textContent.toLowerCase().includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  count.textContent = `${visible} cursor ${visible === 1 ? "style" : "styles"}`;
  empty.hidden = visible !== 0;
}

search.addEventListener("input", filterCards);
document.getElementById("reset").addEventListener("click", () => {
  search.value = "";
  filterCards();
  search.focus();
});

grid.addEventListener("click", async (event) => {
  const button = event.target.closest(".copy-btn");
  if (!button) return;
  const value = button.dataset.copy;
  try {
    await navigator.clipboard.writeText(value);
    toast.textContent = `Copied: ${value}`;
  } catch {
    toast.textContent = `CSS: ${value}`;
  }
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1500);
});
