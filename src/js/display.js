import { generateMealFromCalories, savedArrayCalories, savedArrayMealType} from "./api.js";
import { stopChart, updateChart, startChart } from "./chart.js";
import { item1, item1Nut, item2, item2Nut, item3, item3Nut, item4, item4Nut } from "./object.js";
let metric = true; //   True for metric units || False for american units
let kcalSelector = document.querySelector(".kcal");
let proteinSelector = document.querySelector(".protein");
let carbsSelector = document.querySelector(".carbs");
let fatSelector = document.querySelector(".fat");
let mealWrapper = document.querySelector(".mealWrapper");
let renewButton = document.getElementById("renewButton");
let renewInput = document.getElementById("renewInput");
let mealcounter = 1;

function makeMealCard() { // Generates the layout of the Meal Card
    let outsideDiv = document.createElement("div");
    outsideDiv.classList.add("outsideDiv");
    let h1 = document.createElement("h1");
    h1.classList.add("mealNumber");
    let h2 = document.createElement("h2");
    h2.classList.add("portions");
    outsideDiv.appendChild(h1);
    outsideDiv.appendChild(h2);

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


    outsideDiv.appendChild(mealCard);
    return outsideDiv;
}

function generateCalories(mealCard, calorieObject, numberOfTimes) { // Add calories to the sum
    let calories = calorieObject.calories.split("k")[0];
    let protein = calorieObject.protein.split("g")[0];
    let carbs = calorieObject.carbs.split("g")[0];
    let fat = calorieObject.fat.split("g")[0];

    mealCard.querySelector(".food-macros").innerHTML =  calories + " kcal : " + protein + "P " + carbs + "C " + fat + "F";
    increaseMacroCount(calories, protein, carbs, fat, numberOfTimes);
}

function increaseMacroCount(calories, protein, carbs, fat, numberOfTimes) { // Add macro count to the DOM
    let prevKcal = Number(kcalSelector.innerHTML.split(" ")[0]);
    let prevProtein = Number(proteinSelector.innerHTML.split("P")[0]);
    let prevCarb = Number(carbsSelector.innerHTML.split("C")[0]);
    let prevFat = Number(fatSelector.innerHTML.split("F")[0]);

    kcalSelector.innerHTML = `${prevKcal + Number(calories) * numberOfTimes} kcal`;
    proteinSelector.innerHTML = `${prevProtein + Number(protein) * numberOfTimes}P`;
    carbsSelector.innerHTML = `${prevCarb + Number(carbs) * numberOfTimes}C`;
    fatSelector.innerHTML = `${prevFat + Number(fat) * numberOfTimes}F`;
}

function generateTitleImg(mealCard, title, imageSrc) { // Add title and image to the DOM element
    mealCard.querySelector(".food-name").innerHTML = title;
    mealCard.querySelector("img").src = imageSrc;
}

function generateIngredients(mealCard, ingredients) { // Add ingredients to the DOM element
    let div = document.createElement("div");
    let ul = document.createElement("ul");
    ingredients.forEach(ingredientObject => {
        let li = document.createElement("li");
        let p = document.createElement("p");
        if (metric) {
            let newSentence = (ingredientObject.measures.metric.amount).toFixed(1) + " " + ingredientObject.measures.metric.unitShort + " " +  ingredientObject.originalName;
            p.innerHTML = newSentence;
        } else {
            p.innerHTML = ingredientObject.original;
        }
        li.appendChild(p);
        ul.appendChild(li);
    });
    div.appendChild(ul);
    mealCard.querySelector(".ingredients").appendChild(div);
}

function generateInstructions(mealCard, instructions, elem) { // Add instructions to the DOM element.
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

export function displayMeal(MealTotal, nutritionItem, numberOfTimes, place) { // Displays everything on the DOM;

    const newMealCard = makeMealCard();
    generateCalories(newMealCard, nutritionItem, numberOfTimes);
    generateTitleImg(newMealCard, MealTotal.title, MealTotal.image);
    generateIngredients(newMealCard, MealTotal.extendedIngredients);
    generateInstructions(newMealCard, MealTotal.analyzedInstructions, MealTotal);
    newMealCard.querySelector(".mealNumber").innerHTML ="Meal " + mealcounter;
    mealcounter++
    newMealCard.querySelector(".portions").innerHTML = `1 of ${MealTotal.servings} portions`;
    if (place == 0) {
        mealWrapper.appendChild(newMealCard);
    } else {
        mealWrapper.insertBefore(newMealCard,mealWrapper.children[place-1]);
    }
}

export function removeFromDom(elementNumber) { // Removes element from MealWrapper. Starts on 1.
    const parent = mealWrapper;
    const child = parent.children[elementNumber-1];
    parent.removeChild(child);
}

function addToDom(element, number) { // Adds element to DOM under MealWrapper. Starts on 1.
    const parent = mealWrapper;
    parent.insertBefore(element, parent.children[number-1]);
}

async function renewMeal() {
    if (renewInput.value == "" || renewInput.value <= 0) {
        alert("Need meal number to renew");
        return;
    } else if (renewInput.value > mealWrapper.children.length) {
        alert("No meal nr: " + renewInput.value);
        renewInput.value = "";
        return;
    }else {
        let number = renewInput.value;
        await removeCalories(number);
        await removeFromDom(number);
        mealcounter = number;
        await generateMealFromCalories(savedArrayCalories[number-1], savedArrayMealType[number-1],number);
        updateChart();
    }
}

// renewButton.addEventListener("click", function() {
//     renewMeal();
// })

function removeCalories(MealNr) {
    MealNr = MealNr - 1;
    let macroItem = mealWrapper.children[MealNr].children[2].querySelector(".food-macros").innerHTML.split(" ");
    let calorie = macroItem[0];
    let protein = macroItem[3].split("P")[0];
    let carbs = macroItem[4].split("C")[0];
    let fat = macroItem[5].split("F")[0];
    let portions = mealWrapper.children[MealNr].children[1].innerHTML.split(" ")[0];
    increaseMacroCount(-calorie, -protein, -carbs, -fat, portions);
}

export function removeAllInfo() {
    stopChart();
    let counter = mealWrapper.children.length;
    for (let i = counter; i >= 1 ; i--) {
        removeCalories(i);
        removeFromDom(i);
    }
    mealcounter = 1;
}

displayMeal(item1, item1Nut,1);
displayMeal(item2, item2Nut,1);
displayMeal(item3, item3Nut,1);
displayMeal(item4, item4Nut,1);
startChart();