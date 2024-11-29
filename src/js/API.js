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
        let number = Math.round((calories/randomNum)*2) / 2; // How many portions to get to the desired calorie amount.
        addPortion = number;
        calories = calories / number;
        minCal = Number(calories)-50; // Adds the difference allowed per meal. (This may be multiplied if many portions, as it only searches recipes per ONE portion. 2 portions will give max difference of a 100.)
        maxCal = Number(calories)+50;
    } else {
        minCal = Number(calories)-50;
        maxCal = Number(calories)+50;
    }
    const space = "%20";

    if (typeOfDish.split(" ").length > 1) {
        const split = typeOfDish.split(" ");
        typeOfDish = `${split[0]}${space}${split[1]}` // Would be lunch. Setting up in a variable for easy access for the link.
    }

    let allergySelector = document.getElementById("allergySelector"); // Fetching the right format of allergies.
    let dietSelector = document.getElementById("dietSelector"); // Fetching the right format of diet.
   
    console.log("MIN: " + minCal + "\n" + "MAX: " + maxCal);

    let link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2&instructionsRequired=true`;

    if (dietSelector.innerHTML != "") { // Diet selected
    link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch${"diet=" + dietSelector.innerHTML.toLowerCase()}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2&instructionsRequired=true`;
    } else if (allergySelector.innerHTML != "") { // Allergy selected
    link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?${"intolerances=" + allergySelector.innerHTML.toLowerCase().split(", ").join()}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2&instructionsRequired=true`;
    }
    if (dietSelector.innerHTML != "" && allergySelector.innerHTML != "") { // Allergy and diet selected
        link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?${"diet=" + dietSelector.innerHTML.toLowerCase()}${"&intolerances=" + allergySelector.innerHTML.toLowerCase().split(", ").join()}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2&instructionsRequired=true`;
    }
    console.log("LINK: " + link)

    const optionsSearch = { // Options for API search (HIDE KEY)
        method: 'GET',
        headers: {
            'x-rapidapi-key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'x-rapidapi-host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    let resultList;

    await fetch(link, optionsSearch)
    .then(response => response.json())
    .then(data => {
        console.log(data); // Log the raw response
        resultList = data.results; 
    })
    .catch(err => console.error(err));

    let firstID;
    console.log("RESULTLIST: " + resultList);
    await validateAPISearchResults(resultList).then(result => { // Needs validation due to inconsistencies in the API.
        firstID = result;
    })

    const options2 = { // Now need to get the info for the meal.
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    let totalMealInfo; // After the next fetch part, will contain all the data for the meal to display.

    await fetch(`https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/${firstID}/information`, options2) 
    .then(response => response.json())
    .then(response => totalMealInfo = response)
    .catch(err => console.error(err));


    let nutritionOfMeal = await getNutrition(firstID); // Get nutrition info of the meal.
    console.log(totalMealInfo);
    console.log(nutritionOfMeal);

    console.log("Portions for meal: " + Number(addPortion));
    if (addPortion > 0) { // Add accordingly portions.
        displayMeal(totalMealInfo, nutritionOfMeal, addPortion, number); // Display the meal to the user.
        addYPortionsToMealNrX((addPortion - 1), number); // "addPortion" will have total portions needed, so need to remove 1 from it, as my function adds portions on top of the already existing portions.
    } else {
        displayMeal(totalMealInfo, nutritionOfMeal, 1, number); // Display the meal to the user.
    }
}



export async function getNutrition(id) { // Returns promise of nutrition for a meal based on its ID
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
    console.log("RESULT IN VALIDATING: " + results);
    let current = results[iteration]; // results contains 10 items. Will go through all of them until finding an accurate one.
    while (iteration < results.length) {
        let Nutrition1 = current.nutrition.nutrients[0].amount; // Calories on the meal item
        let Nutrition2;
        await getNutrition(current.id).then(function(result) {
            Nutrition2 = result.calories.split("k")[0]; // Calories in a different section
        });
        let minimumCal = Nutrition1 - 25;
        let maximumCal = Nutrition1 + 25;
        if (Nutrition2 > minimumCal && Nutrition2 < maximumCal) { // Checks if both the calories are close to eachother. Sometimes the meals have 2 different calorie counts, which could make it highly inaccurate.
            console.log("SUCCESS ON VALIDATION!");
            return current.id;
        } else { // Inconsistent, new iteration.
            iteration++;
            console.log("Failed NR: " + iteration);
            current = results[iteration];
        }
    }
}