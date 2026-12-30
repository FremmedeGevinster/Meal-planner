import { generateMealFromCalories, resetSavedArrays } from "./api.js";
import { generateChart } from "./chart.js";
import { removeAllInfo, addLoadingMealDivs, addError, removeError } from "./display.js";

let mealWrapper = document.querySelector(".mealWrapper");
let calorieGoal = document.getElementById("calorieGoal");
let submitButton = document.getElementById("save");
let numberMeals = document.getElementById("totalMeals");
let errorMessage = document.getElementById("errorMessage");

submitButton.addEventListener("click", function () { // Adds eventlistener for SUBMIT button
    let presentError = false;
    removeError(0);
    removeError(1);
    let num = Number(calorieGoal.value);
    if (calorieGoal.value < 500 || calorieGoal.value > 10000) { // If calorie goal is out of bounds, throw error:
        addError(0, "Add calores between 500 and 10000"); // Adds error message and color for inputfield.
        calorieGoal.value = null;
        presentError = true;
    }
    if (isNaN(num)) { // If No number:
        addError(0, "Add a number");
        calorieGoal.value = null;
        presentError = true;
    }
    if (numberMeals.innerHTML == "") { // If not added number of meals:
        addError(1, "Add meal count");
        numberMeals.value = null;
        presentError = true;
    }
    if (submitButton.innerHTML != "Submit" && !presentError) { // Reset all info and remove anything from inputs (as the meals will re-generate, would´nt want user to remove info every time manually.)
        removeAllInfo(); // Removes all visible elements.
        resetSavedArrays(); // Resets the saved arrays (Caloriesamount and mealtype for each item thats been added)
    }
    if (!presentError) { // If no error, generate the meals:
        GenerateMealsFromInput();
        submitButton.innerHTML = "Update";
    }
});

export function addYPortionsToMealNrX(Y, NrX) { // Add a certain amount (Y) of portions to a specific meal (NrX)
    const item = mealWrapper.children[NrX - 1].childNodes[1].innerHTML.split(" ");
    const newSentence = `${Number(item[0]) + Y} ${item[1]} ${item[2]} ${item[3]}`;
    mealWrapper.children[NrX - 1].childNodes[1].innerHTML = newSentence;
}

let isRunning = false; // Prevents anyone from spamming the Submit button, causing problems.
async function GenerateMealsFromInput() { // Algorithm to generate meals from the user input
    errorMessage.textContent = "";
    try {
        if (!isRunning) {
            isRunning = true;
            let calorie = calorieGoal.value;
            let mealAmount = numberMeals.innerHTML;
            addLoadingMealDivs(mealAmount); // Adds the loading animation for the number of meals.
            if (mealAmount <= 3) { // Seperating meal types to a "common" one. The % of calories are just approximations.
                if (mealAmount == 1) {
                    await generateMealFromCalories(calorie, "main course", 1);
                } else if (mealAmount == 2) {
                    await generateMealFromCalories(calorie * 0.4, "lunch", 1);
                    await generateMealFromCalories(calorie * 0.6, "main course", 2);
                } else {
                    await generateMealFromCalories(calorie * 0.25, "breakfast", 1);
                    await generateMealFromCalories(calorie * 0.35, "lunch", 2);
                    await generateMealFromCalories(calorie * 0.40, "main course", 3);
                }
            } else {
                let counter = 4; // Anything above 3 meals will add snacks for the rest of the meals.
                await generateMealFromCalories(calorie * 0.20, "breakfast", 1);
                await generateMealFromCalories(calorie * 0.25, "lunch", 2);
                await generateMealFromCalories(calorie * 0.25, "main course", 3);
                let eachSnackCalorie = (calorie * 0.3) / (mealAmount - 3);
                for (let i = 3; i < mealAmount; i++) {
                    await generateMealFromCalories(eachSnackCalorie, "snack", counter);
                    counter++;
                }
            }
            await generateChart();
            isRunning = false;
        }
    } catch (error) {
        console.error(err);
        errorMessage.textContent = err.message;
    }
} 