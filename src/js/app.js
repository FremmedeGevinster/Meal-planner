import { generateMealFromCalories } from "./api.js";
import { generateChart } from "./chart.js";
import { removeAllInfo, addLoadingMealDivs } from "./display.js";

let mealWrapper = document.querySelector(".mealWrapper");
let calorieGoal = document.getElementById("calorieGoal");
let submitButton = document.getElementById("save");
let numberMeals = document.getElementById("numberMeals");

submitButton.addEventListener("click", function() { // Adds user input listener
    if (submitButton.innerHTML != "Submit") {
        console.log("BEFORE ALL INFO REMOVED");
        removeAllInfo();
    }
    let num = Number(calorieGoal.value);
    if (calorieGoal.value < 500 || calorieGoal.value > 10000) {
        alert("Input calories must be between 500 and 10000");
        calorieGoal.value = null;
    } else if (isNaN(num)) {
        alert("Not a number!");
        calorieGoal.value = null;
    } else if (numberMeals.value > 7 || numberMeals.value <= 0) {
        alert("Number of meals must be between 1 and 7");
        numberMeals.value = null;
    } else {
        GenerateMealsFromInput();
        submitButton.innerHTML = "Update";
    }
});

export function addYPortionsToMealNrX(Y, NrX) { // Add a certain amount of portions to a specific meal
    const item = mealWrapper.children[NrX-1].childNodes[1].innerHTML.split(" ");
    const newSentence = `${Number(item[0]) + Y} ${item[1]} ${item[2]} ${item[3]}`;
    mealWrapper.children[NrX-1].childNodes[1].innerHTML = newSentence;
}

async function GenerateMealsFromInput() { // Algorithm to generate meals from the user input
    let calorie = calorieGoal.value;
    let mealAmount = numberMeals.value;
    addLoadingMealDivs(mealAmount);
    if (mealAmount <= 3) {
        if (mealAmount == 1) {
            await generateMealFromCalories(calorie, "main course", 1);
        } else if (mealAmount == 2) {
            await generateMealFromCalories(calorie*0.4, "lunch", 1);
            await generateMealFromCalories(calorie*0.6, "main course", 2);
        } else {
            await generateMealFromCalories(calorie*0.25, "breakfast",1);
            await generateMealFromCalories(calorie*0.35, "lunch",2);
            await generateMealFromCalories(calorie*0.40, "main course",3);
        }
    } else {
        let counter = 4;
        await generateMealFromCalories(calorie*0.20, "breakfast",1);
        await generateMealFromCalories(calorie*0.25, "lunch",2);
        await generateMealFromCalories(calorie*0.25, "main course",3);
        let eachSnackCalorie = (calorie*0.3)/(mealAmount - 3);
        for (let i = 3; i < mealAmount; i++) {
            await generateMealFromCalories(eachSnackCalorie, "snack",counter);
            counter++;
        }
    }
    await generateChart();
}