const recipes = [
    {
        name: "Apple Crisp",
        imgSrc: "images/apple-crisp.jpg",
        imgAlt: "Apple crisp topped with vanilla ice cream",
        tags: ["Dessert", "Fruit"],
        rating: 4,
        description: "This apple crisp recipe is a simple yet delicious fall dessert that's great served warm with vanilla ice cream.",
    },
    {
        name: "Black Beans and Rice",
        imgSrc: "images/black-beans-and-rice.jpg",
        imgAlt: "Black beans and rice with tomatoes",
        tags: ["Dinner", "Vegetarian"],
        rating: 4,
        description: "A hearty, budget-friendly meal made with black beans, rice, tomatoes, and savory seasonings.",
    },
    {
        name: "Chicken Curry",
        imgSrc: "images/chicken-curry.webp",
        imgAlt: "Chicken curry served with rice and naan",
        tags: ["Dinner", "Chicken"],
        rating: 5,
        description: "Tender chicken simmered in a flavorful curry sauce and served with rice and warm naan.",
    },
    {
        name: "Chocolate Chip Cookies",
        imgSrc: "images/chocolate-chip-cookies.jpg",
        imgAlt: "Freshly baked chocolate chip cookies",
        tags: ["Dessert", "Cookies"],
        rating: 5,
        description: "A classic batch of soft, golden cookies filled with chocolate chips.",
    },
    {
        name: "Escalopes de Poulet a la Creme with steamed green beans",
        imgSrc: "images/escalopes-de-poulet-a-la-creme.webp",
        imgAlt: "Chicken escalopes with a creamy mushroom sauce",
        tags: ["Dinner", "Chicken", "French"],
        rating: 4,
        description: "Tender chicken escalopes served with a rich cream and mushroom sauce.",
    },
    {
        name: "German Gooseberry Cake",
        imgSrc: "images/german-gooseberry-cake.jpg",
        imgAlt: "German gooseberry cake with a crumb topping",
        tags: ["Dessert", "Cake", "Fruit"],
        rating: 4,
        description: "A German-style cake layered with tart gooseberries, creamy filling, and a buttery crumb topping.",
    },
    {
        name: "Roasted Potatoes",
        imgSrc: "images/roasted-potatoes.webp",
        imgAlt: "Golden roasted potato slices",
        tags: ["Side Dish", "Vegetarian"],
        rating: 4,
        description: "Crispy, golden potatoes roasted with simple seasonings for an easy side dish.",
    },
    {
        name: "Sweet Potato Waffles",
        imgSrc: "images/sweet-potato-waffle-md.jpg",
        imgAlt: "Golden sweet potato waffles served with greens",
        tags: ["Breakfast", "Vegetarian"],
        rating: 4,
        description: "Savory waffles made with sweet potato and served with fresh greens.",
    },
];

const searchForm = document.querySelector(".search");
const searchInput = document.querySelector("#recipe-search");
const recipeResults = document.querySelector("#recipe-results");

function createRecipeCard(recipe) {
    const article = document.createElement("article");
    article.className = "recipe";

    const image = document.createElement("img");
    image.className = "recipe-image";
    image.src = recipe.imgSrc;
    image.alt = recipe.imgAlt;
    article.append(image);

    const details = document.createElement("div");
    details.className = "recipe-details";

    const category = document.createElement("span");
    category.className = "recipe-category";
    category.textContent = recipe.tags[0];
    details.append(category);

    const heading = document.createElement("h2");
    heading.textContent = recipe.name;
    details.append(heading);

    const rating = document.createElement("span");
    rating.className = "rating";
    rating.setAttribute("role", "img");
    rating.setAttribute("aria-label", `Rating: ${recipe.rating} out of 5 stars`);
    rating.textContent = `${"★".repeat(recipe.rating)}${"☆".repeat(5 - recipe.rating)}`;
    details.append(rating);

    const description = document.createElement("p");
    description.className = "recipe-description";
    description.textContent = recipe.description;
    details.append(description);

    article.append(details);
    return article;
}

function renderRecipes(matches) {
    recipeResults.replaceChildren();

    if (matches.length === 0) {
        const message = document.createElement("p");
        message.className = "no-results";
        message.textContent = "No recipes found. Try a different search.";
        recipeResults.append(message);
        return;
    }

    matches.forEach((recipe) => recipeResults.append(createRecipeCard(recipe)));
}

function searchRecipes(query) {
    const keywords = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);

    return recipes
        .filter((recipe) => {
            const searchableText = [
                recipe.name,
                recipe.description,
                ...recipe.tags,
            ].join(" ").toLocaleLowerCase();

            return keywords.every((keyword) => searchableText.includes(keyword));
        })
        .sort((first, second) => first.name.localeCompare(second.name));
}

renderRecipes([recipes[Math.floor(Math.random() * recipes.length)]]);

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    renderRecipes(searchRecipes(searchInput.value));
});
