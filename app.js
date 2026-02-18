// ==============================
// Recipe Data (Same as Part 1)
// ==============================

const recipes = [
    { id: 1, title: "Classic Spaghetti Carbonara", time: 25, difficulty: "easy", description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.", category: "pasta" },
    { id: 2, title: "Chicken Tikka Masala", time: 45, difficulty: "medium", description: "Tender chicken pieces in a creamy, spiced tomato sauce.", category: "curry" },
    { id: 3, title: "Homemade Croissants", time: 180, difficulty: "hard", description: "Buttery, flaky French pastries that require patience but deliver amazing results.", category: "baking" },
    { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.", category: "salad" },
    { id: 5, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.", category: "meat" },
    { id: 6, title: "Vegetable Stir Fry", time: 20, difficulty: "easy", description: "Colorful mixed vegetables cooked quickly in a savory sauce.", category: "vegetarian" },
    { id: 7, title: "Pad Thai", time: 30, difficulty: "medium", description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.", category: "noodles" },
    { id: 8, title: "Margherita Pizza", time: 60, difficulty: "medium", description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.", category: "pizza" }
];

// ==============================
// State Management
// ==============================

let currentFilter = "all";
let currentSort = "none";

// ==============================
// DOM Selections
// ==============================

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");

// ==============================
// Card Generator
// ==============================

const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// ==============================
// Pure Filter Functions
// ==============================

const applyFilter = (recipes, filterType) => {
    switch (filterType) {
        case "easy":
            return recipes.filter(recipe => recipe.difficulty === "easy");
        case "medium":
            return recipes.filter(recipe => recipe.difficulty === "medium");
        case "hard":
            return recipes.filter(recipe => recipe.difficulty === "hard");
        case "quick":
            return recipes.filter(recipe => recipe.time < 30);
        default:
            return recipes;
    }
};

// ==============================
// Pure Sort Functions
// ==============================

const applySort = (recipes, sortType) => {
    const recipesCopy = [...recipes];

    switch (sortType) {
        case "name":
            return recipesCopy.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        case "time":
            return recipesCopy.sort((a, b) =>
                a.time - b.time
            );
        default:
            return recipesCopy;
    }
};

// ==============================
// Render Function
// ==============================

const renderRecipes = (recipesToRender) => {
    recipeContainer.innerHTML = recipesToRender
        .map(createRecipeCard)
        .join("");
};

// ==============================
// Update Display (Main Logic)
// ==============================

const updateDisplay = () => {
    let updatedRecipes = applyFilter(recipes, currentFilter);
    updatedRecipes = applySort(updatedRecipes, currentSort);

    renderRecipes(updatedRecipes);

    updateActiveButtons();

    console.log(
        `Displaying ${updatedRecipes.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
    );
};

// ==============================
// Active Button Styling
// ==============================

const updateActiveButtons = () => {
    filterButtons.forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.filter === currentFilter
        );
    });

    sortButtons.forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.sort === currentSort
        );
    });
};

// ==============================
// Event Listeners
// ==============================

filterButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        currentFilter = e.target.dataset.filter;
        updateDisplay();
    });
});

sortButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        currentSort = e.target.dataset.sort;
        updateDisplay();
    });
});

// ==============================
// Initialize App
// ==============================

updateDisplay();
