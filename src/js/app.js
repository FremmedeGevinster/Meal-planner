//import {Chart} from "chart.js";

let mealWrapper = document.querySelector(".mealWrapper");
let calorieGoal = document.getElementById("calorieGoal");
let save = document.getElementById("save");
let numberMeals = document.getElementById("numberMeals");
let kcalSelector = document.querySelector(".kcal");
let proteinSelector = document.querySelector(".protein");
let carbsSelector = document.querySelector(".carbs");
let fatSelector = document.querySelector(".fat");


function makeMealCard() {
    let mealCard = document.createElement("div");
    mealCard.classList.add("meal-card");

    let mealInfo = document.createElement("div");
    mealInfo.classList.add("meal-info");
    mealCard.appendChild(mealInfo);

    let mealImg = document.createElement("img");
    mealImg.src = "";
    mealImg.alt = "";
    mealInfo.appendChild(mealImg);

    let foodInfo = document.createElement("div");
    foodInfo.classList.add("food-info");
    mealInfo.appendChild(foodInfo);

    let foodName = document.createElement("div");
    foodName.classList.add("food-name");
    foodName.textContent = "TITLE";
    foodInfo.appendChild(foodName);

    let foodMacros = document.createElement("p");
    foodMacros.classList.add("food-macros");
    foodMacros.textContent = "CALORIES";
    foodInfo.appendChild(foodMacros);

    let mealPopup = document.createElement("div");
    mealPopup.classList.add("meal-popup");
    mealCard.appendChild(mealPopup);

    let popupInner = document.createElement("div");
    mealPopup.appendChild(popupInner);

    let ingredients = document.createElement("div");
    ingredients.classList.add("ingredients");
    popupInner.appendChild(ingredients);

    let ingredientsHeader = document.createElement("h2");
    ingredientsHeader.textContent = "INGREDIENTS:";
    ingredients.appendChild(ingredientsHeader);

    let ingredientsText = document.createElement("p");
    ingredients.appendChild(ingredientsText);

    let instructions = document.createElement("div");
    instructions.classList.add("instructions");
    popupInner.appendChild(instructions);

    let instructionsHeader = document.createElement("h2");
    instructionsHeader.textContent = "INSTRUCTIONS:";
    instructions.appendChild(instructionsHeader);

    let instructionsText = document.createElement("p");
    instructions.appendChild(instructionsText);

    return mealCard;
}

function generateCalories(mealCard, calorieObject) {
    let calories = calorieObject.calories.split("k")[0];
    let protein = calorieObject.protein.split("g")[0];
    let carbs = calorieObject.carbs.split("g")[0];
    let fat = calorieObject.fat.split("g")[0];

    mealCard.querySelector(".food-macros").innerHTML =  calories + " kcal : " + protein + "P " + carbs + "C " + fat + "F";
    increaseMacroCount(calories, protein, carbs, fat);
}

function increaseMacroCount(calories, protein, carbs, fat) {
    let prevKcal = Number(kcalSelector.innerHTML.split(" ")[0]);
    let prevProtein = Number(proteinSelector.innerHTML.split("P")[0]);
    let prevCarb = Number(carbsSelector.innerHTML.split("C")[0]);
    let prevFat = Number(fatSelector.innerHTML.split("F")[0]);

    kcalSelector.innerHTML = `${prevKcal + Number(calories)} kcal`;
    proteinSelector.innerHTML = `${prevProtein + Number(protein)}P`;
    carbsSelector.innerHTML = `${prevCarb + Number(carbs)}C`;
    fatSelector.innerHTML = `${prevFat + Number(fat)}F`;
}

function generateTitleImg(mealCard, title, imageSrc) {
    mealCard.querySelector(".food-name").innerHTML = title;
    mealCard.querySelector("img").src = imageSrc;
}

function generateIngredients(mealCard, ingredients) {
    let div = document.createElement("div");
    let ul = document.createElement("ul");
    ingredients.forEach(ingredientObject => {
        let li = document.createElement("li");
        let p = document.createElement("p");
        p.innerHTML = ingredientObject.original;
        li.appendChild(p);
        ul.appendChild(li);
    });
    div.appendChild(ul);
    mealCard.querySelector(".ingredients").appendChild(div);
}

function generateInstructions(mealCard, instructions, elem) {
    if (instructions.length == 0) {
        let linken = document.createElement("a");
        linken.href = `${elem.sourceUrl}`;
        mealCard.querySelector(".instructions").appendChild(linken);
        return;
    }
    let div = document.createElement("div");
    let ol = document.createElement("ol");
    instructions[0].steps.forEach(instructionsObject => {
        let li = document.createElement("li");
        let p = document.createElement("p");
        p.innerHTML = instructionsObject.step;
        li.appendChild(p);
        ol.appendChild(li);
    });
    div.appendChild(ol);
    mealCard.querySelector(".instructions").appendChild(div);

}

function displayMeal(MealTotal, nutritionItem) {
    const newMealCard = makeMealCard();
    generateCalories(newMealCard, nutritionItem);
    generateTitleImg(newMealCard, MealTotal.title, MealTotal.image);
    generateIngredients(newMealCard, MealTotal.extendedIngredients);
    generateInstructions(newMealCard, MealTotal.analyzedInstructions, MealTotal);
    mealWrapper.appendChild(newMealCard);
}

save.addEventListener("click", function() {
    let num = Number(calorieGoal.value);
    if (calorieGoal.value <= 1000 || calorieGoal.value >= 3000) {
        alert("Input calories between 1000 and 3000");
        calorieGoal.value = null;
    } else if (isNaN(num)) {
        alert("Not a number!");
        calorieGoal.value = null;
    } else {

    }
});

async function generateMealFromCalories(calories, typeOfDish) {
    const minCal = Number(calories - 50);
    const maxCal = Number(calories + 50);
    const space = "%20";

    if (typeOfDish.split(" ").length > 1) {
        const split = typeOfDish.split(" ");
        typeOfDish = `${split[0]}${space}${split[1]}`
    }

    const link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2`;

    const options1 = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    let firstID;

    await fetch(link, options1)
    .then(response => response.json())
    .then(response => firstID = response.results[0].id)
    .catch(err => console.error(err));

    const options2 = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    let TOT;

    await fetch(`https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/${firstID}/information`, options2)
    .then(response => response.json())
    .then(response => TOT = response)
    .catch(err => console.error(err));


    console.log(TOT);
    let nut = await getNutrition(firstID);

    displayMeal(TOT, nut);
}

async function getNutrition(id) {
    let item;
    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    await fetch(`https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/${id}/nutritionWidget.json`, options)
        .then(response => response.json())
        .then(response => item = response)
        .catch(err => console.error(err));
  
    return item;
}








// async function testing(minCal, maxCal) {
//     const link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=${"pasta"}&type=${"breakfast"}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=100&limitLicense=false&ranking=2`;
//     const originalLink = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any&type=${"breakfast"}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2`

//     const options1 = {
//         method: 'GET',
//         headers: {
//             'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
//             'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
//         }
//     };
    
//     let first;

//     await fetch(originalLink, options1)
//     .then(response => response.json())
//     .then(response => first = response)
//     .catch(err => console.error(err));

//     console.log(first);
//     first.results.forEach(elem => {
//         console.log(elem.nutrition.nutrients[0].amount)
//     })
// }

// testing(550, 650); // same as input 600 calories 

async function testingMeals() {
    await generateMealFromCalories(500, "breakfast");
    await generateMealFromCalories(1200, "main course");
    await generateMealFromCalories(450, "snack");
}

//testingMeals();