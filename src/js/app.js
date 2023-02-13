let metric = true;

let mealWrapper = document.querySelector(".mealWrapper");

let calorieGoal = document.getElementById("calorieGoal");
let save = document.getElementById("save");
let allergy = document.getElementById("allergy");
let restrictions = document.getElementById("restriction");  

let numberMeals = document.getElementById("numberMeals");
let kcalSelector = document.querySelector(".kcal");
let proteinSelector = document.querySelector(".protein");
let carbsSelector = document.querySelector(".carbs");
let fatSelector = document.querySelector(".fat");

let mealcounter = 1;


function makeMealCard() {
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

function generateCalories(mealCard, calorieObject, numberOfTimes) {
    let calories = calorieObject.calories.split("k")[0];
    let protein = calorieObject.protein.split("g")[0];
    let carbs = calorieObject.carbs.split("g")[0];
    let fat = calorieObject.fat.split("g")[0];

    mealCard.querySelector(".food-macros").innerHTML =  calories + " kcal : " + protein + "P " + carbs + "C " + fat + "F";
    increaseMacroCount(calories, protein, carbs, fat, numberOfTimes);
}

function increaseMacroCount(calories, protein, carbs, fat, numberOfTimes) {
    let prevKcal = Number(kcalSelector.innerHTML.split(" ")[0]);
    let prevProtein = Number(proteinSelector.innerHTML.split("P")[0]);
    let prevCarb = Number(carbsSelector.innerHTML.split("C")[0]);
    let prevFat = Number(fatSelector.innerHTML.split("F")[0]);

    kcalSelector.innerHTML = `${prevKcal + Number(calories) * numberOfTimes} kcal`;
    proteinSelector.innerHTML = `${prevProtein + Number(protein) * numberOfTimes}P`;
    carbsSelector.innerHTML = `${prevCarb + Number(carbs) * numberOfTimes}C`;
    fatSelector.innerHTML = `${prevFat + Number(fat) * numberOfTimes}F`;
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
        if (metric) {
            let old = ingredientObject.original.split(" ");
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

function displayMeal(MealTotal, nutritionItem, numberOfTimes) {
    const newMealCard = makeMealCard();
    generateCalories(newMealCard, nutritionItem, numberOfTimes);
    generateTitleImg(newMealCard, MealTotal.title, MealTotal.image);
    generateIngredients(newMealCard, MealTotal.extendedIngredients);
    generateInstructions(newMealCard, MealTotal.analyzedInstructions, MealTotal);
    newMealCard.querySelector(".mealNumber").innerHTML ="Meal " + mealcounter;
    mealcounter++
    newMealCard.querySelector(".portions").innerHTML = `1 of ${MealTotal.servings} portions`;
    mealWrapper.appendChild(newMealCard);
}

save.addEventListener("click", function() {
    console.log(allergy.value);
    let num = Number(calorieGoal.value);
    if (calorieGoal.value < 500) {
        alert("Input calories must be above 500");
        calorieGoal.value = null;
    } else if (isNaN(num)) {
        alert("Not a number!");
        calorieGoal.value = null;
    } else if (numberMeals.value > 7 || numberMeals.value <= 0) {
        alert("Number of meals must be between 1 and 7");
        numberMeals.value = null;
    } else {
        GenerateMealsFromInput();
    }
});

async function generateMealFromCalories(calories, typeOfDish) {
    let minCal; let maxCal; let addPortion = 0;
    if (Number(calories) > 1200) {
        let randomNum = Math.floor(Math.random()*5)*100 + 500;
        console.log(calories/randomNum);
        let number = Math.round((calories/randomNum)*2) / 2;
        addPortion = number;
        calories = calories / number;
        minCal = Number(calories - 50);
        maxCal = Number(calories + 50);
    } else {
        minCal = Number(calories - 50);
        maxCal = Number(calories + 50);
    }
    const space = "%20";
    const comma = "%2C";

    if (typeOfDish.split(" ").length > 1) {
        const split = typeOfDish.split(" ");
        typeOfDish = `${split[0]}${space}${split[1]}`
    }

    console.log("MIN: " + minCal + "\n" + "MAX: " + maxCal);

    let link = `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2`;

    // if (restrictions.value != "") {
    //     console.log("TEST: " + restrictions.value);
    //     `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any${"&diet=" + restrictions.value}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2`;
    // } else if (allergy.value != "") {
    //     `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any${"&intolerances=" + allergy.value}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2`;
    // } else if (restrictions.value != "" && allergy.value != "") {
    //     `https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any${"&diet=" + restrictions.value}${"&intolerances=" + allergy.value}&type=${typeOfDish}&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=${minCal}&maxCalories=${maxCal}&number=10&limitLicense=false&ranking=2`;
    // }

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


    console.log(totalMealInfo);
    let nutritionOfMeal = await getNutrition(firstID);
    console.log(nutritionOfMeal);
    
    if (addPortion > 0) {
        displayMeal(totalMealInfo, nutritionOfMeal, addPortion);
        addYPortionsToMealNrX((addPortion - 1), mealWrapper.children.length);
    } else {
        displayMeal(totalMealInfo, nutritionOfMeal, 1);
    }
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

function addPortionToMealNrX(NrX) {
    const item = mealWrapper.children[NrX-1].childNodes[1].innerHTML.split(" ");
    const newSentence = `${Number(item[0]) + 1} ${item[1]} ${item[2]} ${item[3]}`;
    mealWrapper.children[NrX-1].childNodes[1].innerHTML = newSentence;
}

function addYPortionsToMealNrX(Y, NrX) {
    const item = mealWrapper.children[NrX-1].childNodes[1].innerHTML.split(" ");
    const newSentence = `${Number(item[0]) + Y} ${item[1]} ${item[2]} ${item[3]}`;
    mealWrapper.children[NrX-1].childNodes[1].innerHTML = newSentence;
}

async function GenerateMealsFromInput() {
    let calorie = calorieGoal.value;
    let mealAmount = numberMeals.value;
    let allergies = allergy.value;
    let foodRes = restrictions.value;

    if (mealAmount <= 3) {
        if (mealAmount == 1) {
            await generateMealFromCalories(calorie, "main course");
        } else if (mealAmount == 2) {
            await generateMealFromCalories(calorie*0.4, "lunch");
            await generateMealFromCalories(calorie*0.6, "main course");
        } else {
            await generateMealFromCalories(calorie*0.25, "breakfast");
            await generateMealFromCalories(calorie*0.35, "lunch");
            await generateMealFromCalories(calorie*0.40, "main course");
        }
    } else {
        await generateMealFromCalories(calorie*0.20, "breakfast");
        await generateMealFromCalories(calorie*0.25, "lunch");
        await generateMealFromCalories(calorie*0.25, "main course");
        let eachSnackCalorie = (calorie*0.3)/(mealAmount - 3);
        for (let i = 3; i < mealAmount; i++) {
            await generateMealFromCalories(eachSnackCalorie, "snack");
        }
    }
}


async function test() {
    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    let result;
    await fetch('https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/complexSearch?query=any&type=main%20course&fillIngredients=false&addRecipeInformation=false&ignorePantry=true&sort=random&sortDirection=asc&minCalories=550&maxCalories=650&number=5&limitLicense=false&ranking=2', options)
        .then(response => response.json())
        .then(response => result = response)
        .catch(err => console.error(err));

    console.log(result);
    await result.results.forEach(elem => {
        console.log(elem.id);
        console.log(getNutrition(elem.id));
        console.log("DONE with item");
    })
}

//test();

new Chart(document.getElementById('pie-chart'), {
    type: 'pie',
    data: {
      labels: ["Protein", "Carbs", "Fat"],
      datasets: [{
        backgroundColor: ["rgb(151 111 232)", "rgb(252 181 37)",
          "rgb(81 192 188)"
        ],
        data: [400, 404, 900]
      }]
    },
    options: {
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                enabled: false
            },
            datalabels: {
                formatter: (value, context) => {
                    const datapoints = context.chart.config.data.datasets[0].data;

                    let counter = 0;
                    let item;
                    datapoints.forEach(element => {
                        if (element == value) {
                            item = counter;
                        } else {
                            counter++;
                        }
                    })
                    let totalValue = 0;
                    datapoints.forEach(element => {
                        totalValue += element;
                    })
                    return context.chart.config.data.labels[item] +"\n" + (value/totalValue*100).toFixed(1) + "%";
                },
                color: ["white"],
                font: {
                    size: 8,
                    weight: 700
                },
                align: "center"
            }
        },
        title: {
        display: true,
        text: 'Pie Chart for admin panel'
        },
        reponsive: true,
        
    },
    plugins: [ChartDataLabels]
  });


const object1 = [
    {
        "id": 139274,
        "title": "Delicious and Easy Macaroni and Cheese",
        "image": "https://spoonacular.com/recipeImages/139274-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 594.65,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 989714,
        "title": "Cuban Quinoa Bowl with Lemon-Garlic Cashew Dressing",
        "image": "https://spoonacular.com/recipeImages/989714-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 616.489,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 511930,
        "title": "Rustic Italian Farmhouse Pizza",
        "image": "https://spoonacular.com/recipeImages/511930-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 631.47,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 656720,
        "title": "Pork Carnitas with Chipotle BBQ Sauce and Slaw",
        "image": "https://spoonacular.com/recipeImages/656720-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 572.129,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 624731,
        "title": "Farro Salad with Chicken, Beets and Broccoli",
        "image": "https://spoonacular.com/recipeImages/624731-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 633.495,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 659015,
        "title": "Salad With Apples, Gorgonzola and Walnuts",
        "image": "https://spoonacular.com/recipeImages/659015-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 556.833,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 99092,
        "title": "Spicy Bean and Cheese Soft Tacos",
        "image": "https://spoonacular.com/recipeImages/99092-312x231.png",
        "imageType": "png",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 574.365,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 12773,
        "title": "Chicory Salad with Bacon& Crispy Potatoes& and Fried Egg",
        "image": "https://spoonacular.com/recipeImages/12773-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 558.976,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 18861,
        "title": "Pappardelle with Chicken and Winter Greens",
        "image": "https://spoonacular.com/recipeImages/18861-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 555.869,
                    "unit": "kcal"
                }
            ]
        }
    },
    {
        "id": 110743,
        "title": "Angel Hair Pasta With Herbed Chicken",
        "image": "https://spoonacular.com/recipeImages/110743-312x231.jpg",
        "imageType": "jpg",
        "nutrition": {
            "nutrients": [
                {
                    "name": "Calories",
                    "amount": 598.168,
                    "unit": "kcal"
                }
            ]
        }
    }
]

async function validateAPISearchResults(results) { // Returns first validated result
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
//console.log(validateAPISearchResults(object1));