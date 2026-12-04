// I used ChatGPT to explain and review the menu, page controls,
// search, filters, and Save button code.

const pageTitle = document.querySelector("#pageTitle");
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");
const searchBox = document.querySelector("#searchBox");
const filterButtons = document.querySelectorAll(".filter-btn");
const count = document.querySelector("#count");
const savedCount = document.querySelector("#savedCount");
const tourList = document.querySelector("#tourList");

const savedIds = new Set();
let activeCategory = "All";

pageTitle.textContent = "Campus Cafe Menu";

// Hide or show the welcome note and update the button.
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Switch between light and dark mode.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const useDarkMode = root.dataset.bsTheme !== "dark";

  root.dataset.bsTheme = useDarkMode ? "dark" : "light";
  themeBtn.textContent = useDarkMode ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(useDarkMode));
});

// Return the label for the item's price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }

  if (price < 5) {
    return "Under $5";
  }

  return `$${price}`;
}

// Build one card and show whether the item is saved.
function cardHTML(item) {
  const isSaved = savedIds.has(item.id);
  const savedClass = isSaved ? " is-saved" : "";
  const label = isSaved ? "Saved" : "Save";

  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <div class="card-body d-flex flex-column">
          <h2 class="card-title h5">${item.title}</h2>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <button type="button"
                  class="btn-solid theme-primary mt-auto save-btn${savedClass}"
                  data-id="${item.id}"
                  aria-pressed="${isSaved}">${label}</button>
        </div>
      </article>
    </div>
  `;
}

// Display items that match both the selected category and the search.
function renderMenu() {
  if (typeof items === "undefined") {
    count.textContent = "Menu data could not load. Check the file js/data.js.";
    return;
  }

  const query = searchBox.value.trim().toLowerCase();

  // Check whether an item matches both controls.
  const visibleItems = items.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  tourList.innerHTML = visibleItems.length
    ? visibleItems.map(cardHTML).join("")
    : "<p>No menu items match your search.</p>";

  count.textContent = `Showing ${visibleItems.length} of ${items.length} items`;
}

for (const button of filterButtons) {
  // Select this category, update the filter buttons, and redraw the menu.
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    for (const filterButton of filterButtons) {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    }

    renderMenu();
  });
}

searchBox.addEventListener("input", renderMenu);

// Handle all Save buttons with one listener on the card container.
tourList.addEventListener("click", (event) => {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);
  const isSaved = !savedIds.has(id);

  if (isSaved) {
    savedIds.add(id);
  } else {
    savedIds.delete(id);
  }

  button.classList.toggle("is-saved", isSaved);
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  savedCount.textContent = savedIds.size;
});

renderMenu();