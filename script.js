let allRecipes = [];
fetch("https://dummyjson.com/recipes")
  .then((res) => res.json())
  .then((data) => {
    if (data && data.recipes) {
      allRecipes = data.recipes;
      renderRecipes(allRecipes);
    }
  })
  .catch(() => {
    document.getElementById("recipes").innerHTML =
      "<p class='has-text-danger'>Unable to fetch recipes. Please try again later.</p>";
  });

function renderRecipes(recipes) {
  const container = document.getElementById("recipes");
  container.innerHTML = "";
  if (recipes.length) {
    recipes.forEach((recipe) => {
      const col = document.createElement("div");
      col.className =
        "column is-full-mobile is-half-tablet is-one-third-desktop is-one-quarter-widescreen recipe-item";

      col.innerHTML = `
  <div class="card recipe-card">
    <div class="card-image">
      <figure class="image is-4by3">
        <img src="${recipe.image}" alt="${recipe.name}" 
             onerror="this.src='https://via.placeholder.com/300x200?text=No+Image';" />
      </figure>
    </div>
    <div class="card-content">
      <p class="title is-5 has-text-success">${recipe.name}</p>
      <p class="subtitle is-6">⭐ ${recipe.rating} (${
        recipe.reviewCount || 0
      } reviews)</p>
      <p class="is-size-7 has-text-grey">${recipe.tags.join(", ")}</p>
      <div class="mt-3">
        <button class="button is-success is-small">Details</button>
      </div>
    </div>
  </div>
`;

      col.querySelector("button").addEventListener("click", () => {
        showRecipeDetails(recipe);
      });

      container.appendChild(col);
    });
  } else {
    container.innerHTML = "<p>No recipes found.</p>";
  }
}
document.getElementById("searchBar").addEventListener("input", function () {
  const query = this.value.toLowerCase();
  const filtered = allRecipes.filter(
    (recipe) =>
      recipe.name.toLowerCase().includes(query) ||
      recipe.tags.some((tag) => tag.toLowerCase().includes(query))
  );
  renderRecipes(filtered);
  closeDetails();
});

function showRecipeDetails(recipe) {
  const panel = document.getElementById("detailsPanel");
  panel.innerHTML = `
          <button class="button is-danger is-small close-btn" onclick="closeDetails()">Close</button>
          <figure class="image is-3by2 mb-4">
            <img src="${recipe.image}" alt="${recipe.name}" />
          </figure>
          <h2 class="title is-3 has-text-success">${recipe.name}</h2>
          <p class="subtitle is-6">⭐ ${recipe.rating} (${
    recipe.reviewCount || 0
  } reviews)</p>
          <div class="content">
            <p><b>Cuisine:</b> ${recipe.cuisine}</p>
            <p><b>Difficulty:</b> ${recipe.difficulty}</p>
            <p><b>Meal Type:</b> ${recipe.mealType.join(", ")}</p>
            <p><b>Prep Time:</b> ${recipe.prepTimeMinutes} mins</p>
            <p><b>Cook Time:</b> ${recipe.cookTimeMinutes} mins</p>
            <p><b>Servings:</b> ${recipe.servings}</p>
            <p><b>Calories per Serving:</b> ${recipe.caloriesPerServing}</p>
            <p><b>Tags:</b> ${recipe.tags.join(", ")}</p>
          </div>
          <div class="content">
            <h3 class="title is-5">Ingredients</h3>
            <ul>
              ${recipe.ingredients.map((ing) => `<li>${ing}</li>`).join("")}
            </ul>
          </div>
          <div class="content">
            <h3 class="title is-5">Instructions</h3>
            <ol>
              ${recipe.instructions.map((ins) => `<li>${ins}</li>`).join("")}
            </ol>
          </div>
        `;
  panel.classList.remove("is-hidden");
  panel.scrollIntoView({ behavior: "smooth" });
  document.getElementById("closeBtn").addEventListener("click", closeDetails);
}
function closeDetails() {
  const panel = document.getElementById("detailsPanel");
  panel.classList.add("is-hidden");
  panel.innerHTML = "";
}
