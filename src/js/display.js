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

    let topDiv = document.createElement("div");
    topDiv.classList.add("textDivHeader");

    let h1 = document.createElement("h1");
    h1.classList.add("mealNumber");

    let a = document.createElement("a");
    a.innerHTML = `<svg enable-background="new 0 0 128 128" height="28px" id="Layer_1" version="1.1" viewBox="0 0 128 128" width="128px" fill="white" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g><path d="M72.511,90.536c-0.386,1.035,0.14,2.187,1.175,2.573l16.745,6.248c-7.854,5.62-17.1,8.594-26.804,8.594    c-25.435,0-46.127-20.693-46.127-46.128c0-1.104-0.896-2-2-2s-2,0.896-2,2c0,27.64,22.487,50.128,50.127,50.128    c9.725,0,19.026-2.75,27.111-7.966l-3.087,14.551c-0.229,1.08,0.461,2.142,1.541,2.371c0.14,0.03,0.279,0.044,0.417,0.044    c0.925,0,1.755-0.645,1.954-1.586l4.69-22.105l-21.17-7.898C74.051,88.977,72.898,89.501,72.511,90.536z M64.375,16.322    c-9.728,0-19.03,2.749-27.11,7.963l3.086-14.548c0.229-1.081-0.46-2.142-1.541-2.371c-1.077-0.229-2.143,0.461-2.371,1.542    l-4.69,22.104l21.17,7.898c0.23,0.086,0.467,0.127,0.699,0.127c0.811,0,1.573-0.498,1.874-1.302    c0.386-1.034-0.14-2.187-1.175-2.573l-16.747-6.25c7.85-5.618,17.097-8.591,26.806-8.591c25.434,0,46.125,20.691,46.125,46.125    c0,1.104,0.896,2,2,2s2-0.896,2-2C114.5,38.808,92.014,16.322,64.375,16.322z"/></g></g></svg>`;
    a.onclick = refreshMeal;

    topDiv.appendChild(h1);
    topDiv.appendChild(a);

    let h2 = document.createElement("h2");
    h2.classList.add("portions");

    outsideDiv.appendChild(topDiv);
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

    mealCard.querySelector(".food-macros").innerHTML =  calories + " kcal : " + protein + "P " + carbs + "C " + fat + "F"; // Adds macros for each meal card.
    increaseMacroCount(calories, protein, carbs, fat, numberOfTimes); // Adds the macros to the total.
}

function increaseMacroCount(calories, protein, carbs, fat, numberOfTimes) { // Add macro count to the Total.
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

export function displayMeal(MealTotal, nutritionItem, numberOfTimes, place) { // Displays an entire meal and all details;

    const newMealCard = makeMealCard(); // Make the empty meal card
    generateCalories(newMealCard, nutritionItem, numberOfTimes); // 
    generateTitleImg(newMealCard, MealTotal.title, MealTotal.image);
    generateIngredients(newMealCard, MealTotal.extendedIngredients);
    generateInstructions(newMealCard, MealTotal.analyzedInstructions, MealTotal);
    newMealCard.querySelector(".mealNumber").innerHTML ="Meal " + mealcounter;
    mealcounter++
    newMealCard.querySelector(".portions").innerHTML = `1 of ${MealTotal.servings} portions`;
    replaceMealNr(place, newMealCard); // This will replace the animation card.

    // if (place == 0) {
    //     mealWrapper.appendChild(newMealCard);
    // } else {
    //     mealWrapper.insertBefore(newMealCard,mealWrapper.children[place-1]);
    // }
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

async function renewMeal() { // Renew any of the meal cards using the refresh button.
    await removeCalories(number);
    mealcounter = number;
    await generateMealFromCalories(savedArrayCalories[number-1], savedArrayMealType[number-1],number); // All current used meal info are saved in the arrays. (might be buggy if you change diet/allergy when doing this.)
    updateChart();
}

function removeCalories(MealNr) { // Removes calories from the total based on the meal number.
    MealNr = MealNr - 1;
    let macroItem = mealWrapper.children[MealNr].children[2].querySelector(".food-macros").innerHTML.split(" ");
    let calorie = macroItem[0];
    let protein = macroItem[3].split("P")[0];
    let carbs = macroItem[4].split("C")[0];
    let fat = macroItem[5].split("F")[0];
    let portions = mealWrapper.children[MealNr].children[1].innerHTML.split(" ")[0];
    increaseMacroCount(-calorie, -protein, -carbs, -fat, portions);
}

export function removeAllInfo() { // Remove all info, useful for updating everything.
    stopChart(); // stopping macro split chart.
    let counter = mealWrapper.children.length;
    for (let i = counter; i >= 1 ; i--) {
        removeCalories(i);
        removeFromDom(i);
    }
    mealcounter = 1;
}

function createLoadingMealDiv(number) { // Makes the loading meal card.
    const divWrapper = document.createElement("div");
    divWrapper.classList.add("outsideDiv");
    const textdiv = document.createElement("div");
    textdiv.classList.add("loadingTextDiv");
  
    const textDivHeader = document.createElement("div");
    textDivHeader.classList.add("textDivHeader");


    let h1 = document.createElement("h1");
    h1.innerHTML = `Meal ${number}`;
    h1.classList.add("mealNumber");

    let a = document.createElement("a");
    a.innerHTML = `<svg enable-background="new 0 0 128 128" height="28px" id="Layer_1" version="1.1" viewBox="0 0 128 128" width="128px" fill="white" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g><g><path d="M72.511,90.536c-0.386,1.035,0.14,2.187,1.175,2.573l16.745,6.248c-7.854,5.62-17.1,8.594-26.804,8.594    c-25.435,0-46.127-20.693-46.127-46.128c0-1.104-0.896-2-2-2s-2,0.896-2,2c0,27.64,22.487,50.128,50.127,50.128    c9.725,0,19.026-2.75,27.111-7.966l-3.087,14.551c-0.229,1.08,0.461,2.142,1.541,2.371c0.14,0.03,0.279,0.044,0.417,0.044    c0.925,0,1.755-0.645,1.954-1.586l4.69-22.105l-21.17-7.898C74.051,88.977,72.898,89.501,72.511,90.536z M64.375,16.322    c-9.728,0-19.03,2.749-27.11,7.963l3.086-14.548c0.229-1.081-0.46-2.142-1.541-2.371c-1.077-0.229-2.143,0.461-2.371,1.542    l-4.69,22.104l21.17,7.898c0.23,0.086,0.467,0.127,0.699,0.127c0.811,0,1.573-0.498,1.874-1.302    c0.386-1.034-0.14-2.187-1.175-2.573l-16.747-6.25c7.85-5.618,17.097-8.591,26.806-8.591c25.434,0,46.125,20.691,46.125,46.125    c0,1.104,0.896,2,2,2s2-0.896,2-2C114.5,38.808,92.014,16.322,64.375,16.322z"/></g></g></svg>`;

    textDivHeader.appendChild(h1);
    textDivHeader.appendChild(a);

    textdiv.appendChild(textDivHeader);
    divWrapper.appendChild(textdiv);

    const div = document.createElement('div');
    div.classList.add('loadingMeal');
    
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 128 128');
    svg.setAttribute('enable-background', 'new 0 0 128 128');
    svg.setAttribute('width', '128px');
    svg.setAttribute('height', '80px');
    svg.setAttribute('xml:space', 'preserve');
    
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M72.511,90.536c-0.386,1.035,0.14,2.187,1.175,2.573l16.745,6.248c-7.854,5.62-17.1,8.594-26.804,8.594    c-25.435,0-46.127-20.693-46.127-46.128c0-1.104-0.896-2-2-2s-2,0.896-2,2c0,27.64,22.487,50.128,50.127,50.128    c9.725,0,19.026-2.75,27.111-7.966l-3.087,14.551c-0.229,1.08,0.461,2.142,1.541,2.371c0.14,0.03,0.279,0.044,0.417,0.044    c0.925,0,1.755-0.645,1.954-1.586l4.69-22.105l-21.17-7.898C74.051,88.977,72.898,89.501,72.511,90.536z M64.375,16.322    c-9.728,0-19.03,2.749-27.11,7.963l3.086-14.548c0.229-1.081-0.46-2.142-1.541-2.371c-1.077-0.229-2.143,0.461-2.371,1.542    l-4.69,22.104l21.17,7.898c0.23,0.086,0.467,0.127,0.699,0.127c0.811,0,1.573-0.498,1.874-1.302    c0.386-1.034-0.14-2.187-1.175-2.573l-16.747-6.25c7.85-5.618,17.097-8.591,26.806-8.591c25.434,0,46.125,20.691,46.125,46.125    c0,1.104,0.896,2,2,2s2-0.896,2-2C114.5,38.808,92.014,16.322,64.375,16.322z');
    path.setAttribute('fill', 'white');
  
    g.appendChild(path);
    svg.appendChild(g);
    div.appendChild(svg);
    divWrapper.appendChild(div);
    return divWrapper;
}

export function addLoadingMealDivs(numberOfMeals) { // Function to add the loading meals, based on amount of meals.
    for (let i = 1; i <= numberOfMeals; i++) {
        document.querySelector(".mealWrapper").appendChild(createLoadingMealDiv(i));
    }
}

//  addLoadingMealDivs(4);

//      setTimeout(() => {
//          displayMeal(item1, item1Nut,1, 1);
//          displayMeal(item2, item2Nut,1, 2);
//          displayMeal(item3, item3Nut,1, 3);
//          displayMeal(item4, item4Nut,1, 4);
//         startChart();
//      }, 1000);

async function replaceMealNr(number, item) {
    document.querySelector(".mealWrapper").children[number-1].replaceWith(item);
}   

let isRunning = false;

export async function refreshMeal() { // Makes it possible to refresh meals accurately. Not possible to spam it. (might be buggy if you change diet/allergy, as this is not saved.)
    if(isRunning) {
        return;
    }
    isRunning = true;
    for (let i = 0; i < mealWrapper.children.length; i++) {
        if (mealWrapper.children[i].firstChild.children[1] === this) { // As this function is added as onclick on the element, "this" refers to the corresponding meal card.
            await removeCalories(Number(i+1));
            await replaceMealNr(Number(i+1),createLoadingMealDiv(Number(i+1)));
            mealcounter = Number(i+1);
            await generateMealFromCalories(savedArrayCalories[i], savedArrayMealType[i],Number(i+1));
            updateChart(); // Macro split chart updating.
        }
    }
    isRunning = false;
}

export function addError(number, message) { // Can add error to a specific input
    let item = document.querySelectorAll(".inputItemWrapper");
    let newItem = item[number];
    if (newItem.children.length < 3) {
        let newText = document.createElement("p");
        newText.innerHTML = `${message}`;
        newText.classList.add("errorText");
        newItem.appendChild(newText);
    }
    newItem.setAttribute("data-error", `${message}`);
}
 
export function removeError(number) { // Can remove error to a specific input.
    try {
        let item = document.querySelectorAll(".inputItemWrapper");
        let newItem = item[number];
        newItem.removeAttribute("data-error");
        newItem.removeChild(newItem.children[2]);
    } catch (error) {

    }
}