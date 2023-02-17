import { addYPortionsToMealNrX } from "./app.js";
import { displayMeal } from "./display.js";

export let savedArrayCalories = [];
export let savedArrayMealType = [];

export function resetSavedArrays() {
    savedArrayCalories = [];
    savedArrayMealType = [];
}

export async function generateMealFromCalories(calories, typeOfDish, number=1) { // Makes a meal with a certain amount of calories
    let minCal; let maxCal; let addPortion = 0;
    savedArrayCalories.push(calories); 
    savedArrayMealType.push(typeOfDish);
    console.log("CALORIES: " + calories);
    console.log("CALORIE ARRAY: " + savedArrayCalories);
    
    if (Number(calories) > 1200) { // If portionsize is bigger than 1200, get random recipe from range (500, 900), and increase portion size accordingly.
        let randomNum = Math.floor(Math.random()*5)*100 + 500;
        console.log(calories/randomNum);
        let number = Math.round((calories/randomNum)*2) / 2;
        addPortion = number;
        calories = calories / number;
        minCal = Number(calories)-50;
        maxCal = Number(calories)+50;
    } else {
        minCal = Number(calories)-50;
        maxCal = Number(calories)+50;
    }
    const space = "%20";

    if (typeOfDish.split(" ").length > 1) {
        const split = typeOfDish.split(" ");
        typeOfDish = `${split[0]}${space}${split[1]}`
    }

    let allergySelector = document.getElementById("allergySelector");
    let dietSelector = document.getElementById("dietSelector");
   
    console.log("MIN: " + minCal + "\n" + "MAX: " + maxCal);

    let link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2&instructionsRequired=true`;

    if (dietSelector.innerHTML != "") {
    link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any${"&diet=" + dietSelector.innerHTML.toLowerCase()}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2&instructionsRequired=true`;
    } else if (allergySelector.innerHTML != "") {
    link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any${"&intolerances=" + allergySelector.innerHTML.toLowerCase().split(", ").join()}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2&instructionsRequired=true`;
    }
    if (dietSelector.innerHTML != "" && allergySelector.innerHTML != "") {
        link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any${"&diet=" + dietSelector.innerHTML.toLowerCase()}${"&intolerances=" + allergySelector.innerHTML.toLowerCase().split(", ").join()}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2&instructionsRequired=true`;
    }

    const optionsSearch = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    let resultList;

    await fetch(link, optionsSearch)
    .then(response => response.json())
    .then(response => resultList = response.results)
    .catch(err => console.error(err));

    let firstID;
    await validateAPISearchResults(resultList).then(result => {
        firstID = result;
    })

    const options2 = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    let totalMealInfo;

    await fetch(`https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/${firstID}/information`, options2)
    .then(response => response.json())
    .then(response => totalMealInfo = response)
    .catch(err => console.error(err));


    let nutritionOfMeal = await getNutrition(firstID);
    console.log(totalMealInfo);
    console.log(nutritionOfMeal);

    console.log("Portions for meal: " + Number(addPortion));
    if (addPortion > 0) {
        displayMeal(totalMealInfo, nutritionOfMeal, addPortion, number);
        addYPortionsToMealNrX((addPortion - 1), number);
    } else {
        displayMeal(totalMealInfo, nutritionOfMeal, 1, number);
    }
}



export async function getNutrition(id) { // Returns promise of nutrition from ID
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

async function validateAPISearchResults(results) { // Returns first validated result (some data returns non-uniformly, returning first accurate result)
    let iteration = 0;
    let current = results[iteration];
    while (iteration < results.length) {
        let Nutrition1 = current.nutrition.nutrients[0].amount;
        let Nutrition2;
        await getNutrition(current.id).then(function(result) {
            Nutrition2 = result.calories.split("k")[0];
        });
        let minimumCal = Nutrition1 - 25;
        let maximumCal = Nutrition1 + 25;
        if (Nutrition2 > minimumCal && Nutrition2 < maximumCal) {
            console.log("SUCCESS ON VALIDATION!");
            return current.id;
        } else {
            iteration++;
            console.log("Failed NR: " + iteration);
            current = results[iteration];
        }
    }
}