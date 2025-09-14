import { podcasts, genres } from "./data.js";
import { createModal } from "./components/createModal.js";
import { createGrid } from "./views/createGrid.js";
import { GenreService } from "./utils/GenreService.js";

/**
 * Initializes the podcast application.
 *
 * @principle SRP - Only responsible for application startup logic like event binding and rendering initial grid.
 */
function init() {
  // Modal close button
  document
    .getElementById("closeModal")
    .addEventListener("click", createModal.close);

  const grid = createGrid();

  // Get filter dropdowns
  const genreFilter = document.getElementById("genreFilter");
  const sortFilter = document.getElementById("sortFilter");

  // Populate genres dropdown with names
  if (genreFilter && genres) {
    Object.values(genres).forEach((genreName) => {
      const option = document.createElement("option");
      option.value = genreName;
      option.textContent = genreName;
      genreFilter.appendChild(option);
    });
  }

  // Function to apply filters + render
  function renderGrid() {
    let filtered = [...podcasts];

    // Filter by genre
    if (genreFilter && genreFilter.value !== "all") {
      filtered = filtered.filter((p) => {
        const names = GenreService.getNames(p.genres, genres);
        return names.includes(genreFilter.value);
      });
    }

    // Sort by update date
    if (sortFilter) {
      filtered.sort((a, b) => {
        const dateA = new Date(a.updated);
        const dateB = new Date(b.updated);
        return sortFilter.value === "recent" ? dateB - dateA : dateA - dateB;
      });
    }

    grid.render(filtered);
  }

  // Initial render
  renderGrid();

  // Re-render when filters change
  if (genreFilter) genreFilter.addEventListener("change", renderGrid);
  if (sortFilter) sortFilter.addEventListener("change", renderGrid);
}

init();
