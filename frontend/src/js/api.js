import { addYPortionsToMealNrX } from "./app.js";
import { displayMeal } from "./display.js";
import { API_KEY } from "./config.js";

export let savedArrayCalories = [];
export let savedArrayMealType = [];

const params = { // Options for API search
    method: 'GET',
    headers: {
        'x-api-key': API_KEY,
    }
};

export function resetSavedArrays() {
    savedArrayCalories = [];
    savedArrayMealType = [];
}

async function APICall(path, searchParameters = {}) {
    const query = new URLSearchParams(searchParameters); // Makes the searchParameters usable in the URL
    const response = await fetch(`https://api.spoonacular.com${path}?${query}`, params);
    if (response.status === 402) throw new Error("Daily API limit reached. Try again tomorrow.");
    if (!response.ok) throw new Error(`Spoonacular error: ${response.status}`)
    return response.json();
}

export async function generateMealFromCalories(calories, typeOfDish, number = 1) { // Makes a meal with a certain amount of calories
    let minCal; let maxCal; let addPortion = 0;
    savedArrayCalories.push(calories);
    savedArrayMealType.push(typeOfDish);
    // Maximum difference allowed per meal, does not account for increased portion sizes.
    minCal = Number(calories) - 50;
    maxCal = Number(calories) + 50;
    if (Number(calories) > 1200) { // If portionsize is bigger than 1200, get random recipe from range (500, 900), and increase portion size accordingly.
        let randomNum = Math.floor(Math.random() * 5) * 100 + 500;
        let number = Math.round((calories / randomNum) * 2) / 2; // How many portions to get to the desired calorie amount.
        addPortion = number;
        calories = calories / number;
    } 

    let allergies = document.getElementById("allergySelector").textContent.trim().toLowerCase(); // Fetching the right format of allergies.
    let diet = document.getElementById("dietSelector").textContent.trim().toLowerCase(); // Fetching the right format of diet.

    const searchParams = {
        type: typeOfDish,
        minCalories: minCal,
        maxCalories: maxCal,
        number: 10,
        sort: "random",
        instructionsRequired: true,
        addRecipeInformation: true,
        fillIngredients: true,
        ignorePantry: true
    }
    if (diet) searchParams.diet = diet;
    if (allergies) searchParams.intolerances = allergies.split(", ").join(",");

    const resultList = await APICall("/recipes/complexSearch", searchParams);
    const match = await validateAPISearchResults(resultList.results) // Needs validation due to inconsistencies in the API.
    if (!match) throw new Error("No matching recipe found");

    displayMeal(match.recipe, match.nutrition, addPortion || 1, number);
    if (addPortion > 0) addYPortionsToMealNrX(addPortion - 1, number);
}

export async function getNutrition(id) { // Returns promise of nutrition for a meal based on its ID
    return APICall(`/recipes/${id}/nutritionWidget.json`);
}

async function validateAPISearchResults(results) { // Returns the first recipe where both calorie counts agree
    for (const recipe of results) {
        const searchCal = recipe.nutrition.nutrients.find(n => n.name === "Calories").amount;
        const nutrition = await getNutrition(recipe.id);
        if (Math.abs(parseFloat(nutrition.calories) - searchCal) < 25) { // If item is within 25 kcal, return recipe and nutrition.
            return { recipe, nutrition };
        }
    }
    return null;
}