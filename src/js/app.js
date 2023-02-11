let metric = true;

let mealWrapper = document.querySelector(".mealWrapper");
let calorieGoal = document.getElementById("calorieGoal");
let save = document.getElementById("save");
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
    let minCal; let maxCal; let addPortion = 0;
    if (Number(calories) > 1200) {
        let number = Math.round((calories/1200)*2) / 2;
        console.log(number);
        addPortion = number;
        calories = calories / number;
        minCal = Number(calories - 50);
        maxCal = Number(calories + 50);
    } else {
        minCal = Number(calories - 50);
        maxCal = Number(calories + 50);
    }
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

    
    if (addPortion > 0) {
        displayMeal(TOT, nut, addPortion);
        addYPortionsToMealNrX((addPortion - 1), mealWrapper.children.length);
    } else {
        displayMeal(TOT, nut, 1);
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

const obj1 = {
    "vegetarian": false,
    "vegan": false,
    "glutenFree": true,
    "dairyFree": false,
    "veryHealthy": false,
    "cheap": false,
    "veryPopular": false,
    "sustainable": false,
    "lowFodmap": false,
    "weightWatcherSmartPoints": 21,
    "gaps": "no",
    "preparationMinutes": -1,
    "cookingMinutes": -1,
    "aggregateLikes": 216,
    "healthScore": 4,
    "creditsText": "Food Recipes Hq",
    "sourceName": "Food Recipes Hq",
    "pricePerServing": 417.07,
    "extendedIngredients": [
        {
            "id": 1009054,
            "aisle": "Produce",
            "image": "berries-mixed.jpg",
            "consistency": "SOLID",
            "name": "berries",
            "nameClean": "berries",
            "original": "1 cup berries",
            "originalName": "berries",
            "amount": 1,
            "unit": "cup",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "cup",
                    "unitLong": "cup"
                },
                "metric": {
                    "amount": 236.588,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 99016,
            "aisle": "Gourmet",
            "image": "gluten-free-flour.jpg",
            "consistency": "SOLID",
            "name": "chestnut flour",
            "nameClean": "chestnut flour",
            "original": "200 gr chestnut flour (about 1 cup)",
            "originalName": "200 gr chestnut flour (about",
            "amount": 1,
            "unit": "cup",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "cup",
                    "unitLong": "cup"
                },
                "metric": {
                    "amount": 236.588,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 10093831,
            "aisle": "Baking",
            "image": "coconut-sugar.jpg",
            "consistency": "SOLID",
            "name": "coconut sugar",
            "nameClean": "coconut sugar",
            "original": "60g brown or coconut sugar",
            "originalName": "brown or coconut sugar",
            "amount": 60,
            "unit": "g",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 2.116,
                    "unitShort": "oz",
                    "unitLong": "ounces"
                },
                "metric": {
                    "amount": 60,
                    "unitShort": "g",
                    "unitLong": "grams"
                }
            }
        },
        {
            "id": 1123,
            "aisle": "Milk, Eggs, Other Dairy",
            "image": "egg.png",
            "consistency": "SOLID",
            "name": "eggs",
            "nameClean": "egg",
            "original": "2 eggs",
            "originalName": "eggs",
            "amount": 2,
            "unit": "",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 19296,
            "aisle": "Nut butters, Jams, and Honey",
            "image": "honey.png",
            "consistency": "LIQUID",
            "name": "honey",
            "nameClean": "honey",
            "original": "2 tablespoons honey",
            "originalName": "honey",
            "amount": 2,
            "unit": "tablespoons",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                }
            }
        },
        {
            "id": 9152,
            "aisle": "Produce",
            "image": "lemon-juice.jpg",
            "consistency": "LIQUID",
            "name": "lemon juice",
            "nameClean": "lemon juice",
            "original": "1 tablespoon lemon juice",
            "originalName": "lemon juice",
            "amount": 1,
            "unit": "tablespoon",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "Tbsp",
                    "unitLong": "Tbsp"
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "Tbsp",
                    "unitLong": "Tbsp"
                }
            }
        },
        {
            "id": 1077,
            "aisle": "Milk, Eggs, Other Dairy",
            "image": "milk.png",
            "consistency": "LIQUID",
            "name": "milk",
            "nameClean": "milk",
            "original": "1 cup milk",
            "originalName": "milk",
            "amount": 1,
            "unit": "cup",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "cup",
                    "unitLong": "cup"
                },
                "metric": {
                    "amount": 236.588,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 2025,
            "aisle": "Spices and Seasonings",
            "image": "ground-nutmeg.jpg",
            "consistency": "SOLID",
            "name": "cinnamon and nutmeg",
            "nameClean": "nutmeg",
            "original": "cinnamon and nutmeg",
            "originalName": "cinnamon and nutmeg",
            "amount": 5,
            "unit": "servings",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 5,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 5,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        },
        {
            "id": 4053,
            "aisle": "Oil, Vinegar, Salad Dressing",
            "image": "olive-oil.jpg",
            "consistency": "LIQUID",
            "name": "olive oil",
            "nameClean": "olive oil",
            "original": "olive oil",
            "originalName": "olive oil",
            "amount": 5,
            "unit": "servings",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 5,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 5,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        },
        {
            "id": 1036,
            "aisle": "Cheese",
            "image": "ricotta.png",
            "consistency": "SOLID",
            "name": "ricotta",
            "nameClean": "ricotta cheese",
            "original": "300 gr ricotta",
            "originalName": "ricotta",
            "amount": 300,
            "unit": "gr",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 10.582,
                    "unitShort": "oz",
                    "unitLong": "ounces"
                },
                "metric": {
                    "amount": 300,
                    "unitShort": "gr",
                    "unitLong": "grs"
                }
            }
        },
        {
            "id": 11114037,
            "aisle": "Alcoholic Beverages",
            "image": "rum-dark.jpg",
            "consistency": "LIQUID",
            "name": "rum",
            "nameClean": "rum",
            "original": "2 tablespoons rum",
            "originalName": "rum",
            "amount": 2,
            "unit": "tablespoons",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                }
            }
        }
    ],
    "id": 486564,
    "title": "Gluten-Free Tuscan Chestnut Crepes Filled with Sweet Ricotta",
    "readyInMinutes": 45,
    "servings": 5,
    "sourceUrl": "http://www.foodrecipeshq.com/gluten-free-tuscan-chestnut-crepes-filled-with-sweet-ricotta/",
    "image": "https://spoonacular.com/recipeImages/486564-556x370.jpg",
    "imageType": "jpg",
    "summary": "Gluten-Free Tuscan Chestnut Crepes Filled with Sweet Ricotta takes around <b>45 minutes</b> from beginning to end. This recipe serves 5 and costs $4.17 per serving. One serving contains <b>564 calories</b>, <b>14g of protein</b>, and <b>28g of fat</b>. A mixture of eggs, ricotta, milk, and a handful of other ingredients are all it takes to make this recipe so scrumptious. This recipe from Food Recipes Hq has 216 fans. Plenty of people really liked this breakfast. This recipe is typical of Mediterranean cuisine. It is a good option if you're following a <b>gluten free</b> diet. Taking all factors into account, this recipe <b>earns a spoonacular score of 44%</b>, which is pretty good. Try <a href=\"https://spoonacular.com/recipes/italian-chestnut-crepes-with-nutella-cream-filling-gluten-free-522037\">Italian Chestnut Crepes with Nutella Cream filling {gluten free}</a>, <a href=\"https://spoonacular.com/recipes/chestnut-flour-crepes-necci-with-ricotta-and-honey-79843\">Chestnut Flour Crepes (necci) With Ricottan And Honey</a>, and <a href=\"https://spoonacular.com/recipes/chestnut-quinoa-crpes-with-red-currants-and-ricotta-cream-55928\">Chestnut, Quinoa Crêpes With Red Currants And Ricotta Cream</a> for similar recipes.",
    "cuisines": [
        "Mediterranean",
        "French",
        "European"
    ],
    "dishTypes": [
        "morning meal",
        "dessert",
        "brunch",
        "breakfast"
    ],
    "diets": [
        "gluten free"
    ],
    "occasions": [],
    "winePairing": {
        "pairedWines": [
            "cream sherry",
            "port",
            "champagne",
            "bordeaux",
            "moscato dasti",
            "white burgundy"
        ],
        "pairingText": "Crepes works really well with Cream Sherry, Port, and Champagne. A common wine pairing rule is to make sure your wine is sweeter than your food. Delicate desserts go well with Moscato d'Asti, nutty desserts with cream sherry, and caramel or chocolate desserts pair well with port. The NV Johnson Estate Cream Sherry with a 5 out of 5 star rating seems like a good match. It costs about 19 dollars per bottle.",
        "productMatches": [
            {
                "id": 430626,
                "title": "NV Johnson Estate Cream Sherry",
                "description": "Very aromatic with notes of hazelnut, vanilla, and a touch of oak followed by sweet raisins and a touch of yeast. Clean lasting finish. Good now but will reward those allow it to age\"\". A favorite pre-prandial beverage. Consider it with nuts before dinner as an aperitif, or after dinner with dessert, especially chocolates and fruit-based desserts. Also wonderful on cold afternoons, served with biscotti to dip in \"\"Italian-style\"\". \"",
                "price": "$19.49",
                "imageUrl": "https://spoonacular.com/productImages/430626-312x231.jpg",
                "averageRating": 1,
                "ratingCount": 2,
                "score": 0.8571428571428572,
                "link": "https://www.amazon.com/Johnson-Estate-Cream-Sherry-750/dp/B00D3GQSRW?tag=spoonacular-20"
            }
        ]
    },
    "instructions": "In a large bowl, mix the flour with enough milk to get a smooth crepe batter. Set aside.Meantime prepare the berry coulis simmering the berries with the rest of the ingredients for the coulis for 5 mins until the fruit is soft. Remove and allow to cool down.Heat and lightly oil a frying pan. Add 1 ladle of the batter to the pan and tilt slightly to evenly coat the pan.Cook for about 2 minutes or until you see that the top of the batter looks dry. Loosen with a spatula, flip over and cook the other side for one minute. Set aside and keep warm.Spread a spoonful (or more) of fresh ricotta mixed with honey on each, fold them and serve drizzled with berry coulis.",
    "analyzedInstructions": [
        {
            "name": "",
            "steps": [
                {
                    "number": 1,
                    "step": "In a large bowl, mix the flour with enough milk to get a smooth crepe batter. Set aside.Meantime prepare the berry coulis simmering the berries with the rest of the ingredients for the coulis for 5 mins until the fruit is soft.",
                    "ingredients": [
                        {
                            "id": 1009054,
                            "name": "berries",
                            "localizedName": "berries",
                            "image": "berries-mixed.jpg"
                        },
                        {
                            "id": 20081,
                            "name": "all purpose flour",
                            "localizedName": "all purpose flour",
                            "image": "flour.png"
                        },
                        {
                            "id": 9431,
                            "name": "fruit",
                            "localizedName": "fruit",
                            "image": "mixed-fresh-fruit.jpg"
                        },
                        {
                            "id": 1077,
                            "name": "milk",
                            "localizedName": "milk",
                            "image": "milk.png"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404783,
                            "name": "bowl",
                            "localizedName": "bowl",
                            "image": "bowl.jpg"
                        }
                    ],
                    "length": {
                        "number": 5,
                        "unit": "minutes"
                    }
                },
                {
                    "number": 2,
                    "step": "Remove and allow to cool down.",
                    "ingredients": [],
                    "equipment": []
                },
                {
                    "number": 3,
                    "step": "Heat and lightly oil a frying pan.",
                    "ingredients": [
                        {
                            "id": 4582,
                            "name": "cooking oil",
                            "localizedName": "cooking oil",
                            "image": "vegetable-oil.jpg"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404645,
                            "name": "frying pan",
                            "localizedName": "frying pan",
                            "image": "pan.png"
                        }
                    ]
                },
                {
                    "number": 4,
                    "step": "Add 1 ladle of the batter to the pan and tilt slightly to evenly coat the pan.Cook for about 2 minutes or until you see that the top of the batter looks dry. Loosen with a spatula, flip over and cook the other side for one minute. Set aside and keep warm.",
                    "ingredients": [],
                    "equipment": [
                        {
                            "id": 404642,
                            "name": "spatula",
                            "localizedName": "spatula",
                            "image": "spatula-or-turner.jpg"
                        },
                        {
                            "id": 404630,
                            "name": "ladle",
                            "localizedName": "ladle",
                            "image": "ladle.jpg"
                        },
                        {
                            "id": 404645,
                            "name": "frying pan",
                            "localizedName": "frying pan",
                            "image": "pan.png"
                        }
                    ],
                    "length": {
                        "number": 3,
                        "unit": "minutes"
                    }
                },
                {
                    "number": 5,
                    "step": "Spread a spoonful (or more) of fresh ricotta mixed with honey on each, fold them and serve drizzled with berry coulis.",
                    "ingredients": [
                        {
                            "id": 1036,
                            "name": "ricotta cheese",
                            "localizedName": "ricotta cheese",
                            "image": "ricotta.png"
                        },
                        {
                            "id": 0,
                            "name": "spread",
                            "localizedName": "spread",
                            "image": ""
                        },
                        {
                            "id": 1009054,
                            "name": "berries",
                            "localizedName": "berries",
                            "image": "berries-mixed.jpg"
                        },
                        {
                            "id": 19296,
                            "name": "honey",
                            "localizedName": "honey",
                            "image": "honey.png"
                        }
                    ],
                    "equipment": []
                }
            ]
        }
    ],
    "originalId": null
}

const obj2 = {
    "vegetarian": false,
    "vegan": false,
    "glutenFree": true,
    "dairyFree": true,
    "veryHealthy": false,
    "cheap": false,
    "veryPopular": false,
    "sustainable": false,
    "lowFodmap": false,
    "weightWatcherSmartPoints": 28,
    "gaps": "no",
    "preparationMinutes": 10,
    "cookingMinutes": 5,
    "aggregateLikes": 22,
    "healthScore": 37,
    "creditsText": "Casaveneracion",
    "sourceName": "Casaveneracion",
    "pricePerServing": 368.17,
    "extendedIngredients": [
        {
            "id": 10211821,
            "aisle": "Produce",
            "image": "bell-pepper-orange.png",
            "consistency": "SOLID",
            "name": "bell pepper",
            "nameClean": "bell pepper",
            "original": "1 large bell pepper, julienned",
            "originalName": "bell pepper, julienned",
            "amount": 1,
            "unit": "large",
            "meta": [
                "julienned"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "large",
                    "unitLong": "large"
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "large",
                    "unitLong": "large"
                }
            }
        },
        {
            "id": 11670,
            "aisle": "Produce;Ethnic Foods",
            "image": "thai-chiles.jpg",
            "consistency": "SOLID",
            "name": "bird's eye chilies",
            "nameClean": "thai chili",
            "original": "2 bird's eye chilies, finely chopped",
            "originalName": "bird's eye chilies, finely chopped",
            "amount": 2,
            "unit": "",
            "meta": [
                "finely chopped"
            ],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 11215,
            "aisle": "Produce",
            "image": "garlic.png",
            "consistency": "SOLID",
            "name": "garlic",
            "nameClean": "garlic",
            "original": "3 cloves of garlic, minced",
            "originalName": "garlic, minced",
            "amount": 3,
            "unit": "cloves",
            "meta": [
                "minced"
            ],
            "measures": {
                "us": {
                    "amount": 3,
                    "unitShort": "cloves",
                    "unitLong": "cloves"
                },
                "metric": {
                    "amount": 3,
                    "unitShort": "cloves",
                    "unitLong": "cloves"
                }
            }
        },
        {
            "id": 11216,
            "aisle": "Produce;Ethnic Foods;Spices and Seasonings",
            "image": "ginger.png",
            "consistency": "SOLID",
            "name": "ginger",
            "nameClean": "ginger",
            "original": "1/2 tsp. of grated ginger",
            "originalName": "grated ginger",
            "amount": 0.5,
            "unit": "tsp",
            "meta": [
                "grated"
            ],
            "measures": {
                "us": {
                    "amount": 0.5,
                    "unitShort": "tsps",
                    "unitLong": "teaspoons"
                },
                "metric": {
                    "amount": 0.5,
                    "unitShort": "tsps",
                    "unitLong": "teaspoons"
                }
            }
        },
        {
            "id": 6175,
            "aisle": "Ethnic Foods",
            "image": "dark-sauce.jpg",
            "consistency": "SOLID",
            "name": "hoisin sauce",
            "nameClean": "hoisin sauce",
            "original": "1 heaping tbsp. of hoisin sauce",
            "originalName": "heaping tbsp. of hoisin sauce",
            "amount": 1,
            "unit": "tbsp",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "Tbsp",
                    "unitLong": "Tbsp"
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "Tbsp",
                    "unitLong": "Tbsp"
                }
            }
        },
        {
            "id": 1019016,
            "aisle": "Beverages",
            "image": "apple-juice.jpg",
            "consistency": "LIQUID",
            "name": "juice of 2 kalamansi",
            "nameClean": "juice",
            "original": "juice of 2 kalamansi",
            "originalName": "juice of kalamansi",
            "amount": 2,
            "unit": "",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 9176,
            "aisle": "Produce",
            "image": "mango.jpg",
            "consistency": "SOLID",
            "name": "mango",
            "nameClean": "mango",
            "original": "1 ripe mango, thinly sliced",
            "originalName": "ripe mango, thinly sliced",
            "amount": 1,
            "unit": "",
            "meta": [
                "ripe",
                "thinly sliced"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 11282,
            "aisle": "Produce",
            "image": "brown-onion.png",
            "consistency": "SOLID",
            "name": "onion",
            "nameClean": "onion",
            "original": "1 onion, julienned",
            "originalName": "onion, julienned",
            "amount": 1,
            "unit": "",
            "meta": [
                "julienned"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 16098,
            "aisle": "Nut butters, Jams, and Honey",
            "image": "peanut-butter.png",
            "consistency": "SOLID",
            "name": "peanut butter",
            "nameClean": "peanut butter",
            "original": "2 heaping tbsps. of peanut butter (I used the inexpensive oily local kind — Lily's — not sure if other varieties will work)",
            "originalName": "heaping tbsps. of peanut butter (I used the inexpensive oily local kind — Lily's — not sure if other varieties will work)",
            "amount": 2,
            "unit": "tbsps",
            "meta": [
                "(I used the inexpensive oily local kind — Lily's — not sure if other varieties will work)"
            ],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                }
            }
        },
        {
            "id": 10010219,
            "aisle": "Meat",
            "image": "pork-tenderloin-raw.png",
            "consistency": "SOLID",
            "name": "grilled pork",
            "nameClean": "pork",
            "original": "1 1/2 c. of thinly sliced grilled pork",
            "originalName": "thinly sliced grilled pork",
            "amount": 1.5,
            "unit": "c",
            "meta": [
                "thinly sliced"
            ],
            "measures": {
                "us": {
                    "amount": 1.5,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 354.882,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 1102047,
            "aisle": "Spices and Seasonings",
            "image": "salt-and-pepper.jpg",
            "consistency": "SOLID",
            "name": "salt and pepper",
            "nameClean": "salt and pepper",
            "original": "salt and pepper, to taste",
            "originalName": "salt and pepper, to taste",
            "amount": 2,
            "unit": "servings",
            "meta": [
                "to taste"
            ],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        },
        {
            "id": 11291,
            "aisle": "Produce",
            "image": "spring-onions.jpg",
            "consistency": "SOLID",
            "name": "scallions",
            "nameClean": "spring onions",
            "original": "sliced scallions, to garnish",
            "originalName": "sliced scallions, to garnish",
            "amount": 2,
            "unit": "servings",
            "meta": [
                "sliced"
            ],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        },
        {
            "id": 4058,
            "aisle": "Ethnic Foods",
            "image": "sesame-oil.png",
            "consistency": "LIQUID",
            "name": "tiny drizzle of sesame seed oil",
            "nameClean": "sesame oil",
            "original": "a tiny drizzle of sesame seed oil",
            "originalName": "a tiny drizzle of sesame seed oil",
            "amount": 2,
            "unit": "servings",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        },
        {
            "id": 4669,
            "aisle": "Oil, Vinegar, Salad Dressing",
            "image": "vegetable-oil.jpg",
            "consistency": "LIQUID",
            "name": "vegetable cooking oil",
            "nameClean": "vegetable oil",
            "original": "2 tbsps. of vegetable cooking oil",
            "originalName": "vegetable cooking oil",
            "amount": 2,
            "unit": "tbsps",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                }
            }
        },
        {
            "id": 14412,
            "aisle": "Beverages",
            "image": "water.png",
            "consistency": "LIQUID",
            "name": "water",
            "nameClean": "water",
            "original": "hot water",
            "originalName": "hot water",
            "amount": 2,
            "unit": "servings",
            "meta": [
                "hot"
            ],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 2,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        }
    ],
    "id": 522903,
    "title": "Grilled pork, pepper and mango stir fry with peanut sauce",
    "readyInMinutes": 15,
    "servings": 2,
    "sourceUrl": "http://casaveneracion.com/grilled-pork-pepper-and-mango-stir-fry-with-peanut-sauce/",
    "image": "https://spoonacular.com/recipeImages/522903-556x370.jpg",
    "imageType": "jpg",
    "summary": "Grilled pork, pepper and mango stir fry with peanut sauce might be just the main course you are searching for. For <b>$3.68 per serving</b>, this recipe <b>covers 38%</b> of your daily requirements of vitamins and minerals. One serving contains <b>940 calories</b>, <b>37g of protein</b>, and <b>74g of fat</b>. This recipe serves 2. 22 people have tried and liked this recipe. <b>The Fourth Of July</b> will be even more special with this recipe. This recipe from Casaveneracion requires bell pepper, vegetable cooking oil, garlic, and peanut butter. From preparation to the plate, this recipe takes around <b>15 minutes</b>. It is a good option if you're following a <b>gluten free and dairy free</b> diet. With a spoonacular <b>score of 93%</b>, this dish is tremendous. Try <a href=\"https://spoonacular.com/recipes/spicy-ground-pork-and-vegetable-stir-fry-with-peanut-sauce-629072\">Spicy Ground Pork and Vegetable Stir Fry with Peanut Sauce</a>, <a href=\"https://spoonacular.com/recipes/spicy-ground-pork-and-vegetable-stir-fry-with-peanut-sauce-1332661\">Spicy Ground Pork and Vegetable Stir Fry with Peanut Sauce</a>, and <a href=\"https://spoonacular.com/recipes/pork-and-mango-stir-fry-212430\">Pork and Mango Stir-Fry</a> for similar recipes.",
    "cuisines": [],
    "dishTypes": [
        "lunch",
        "main course",
        "main dish",
        "dinner"
    ],
    "diets": [
        "gluten free",
        "dairy free"
    ],
    "occasions": [
        "father's day",
        "4th of july",
        "summer"
    ],
    "winePairing": {
        "pairedWines": [],
        "pairingText": "",
        "productMatches": []
    },
    "instructions": "InstructionsStir together the hoisin sauce and peanut butter until smooth. Pour in enough water to make the mixture pourable but not too thin, about 4 tbsps. or so. Stir in the kalamansi juice and chopped chilies.Heat the cooking oil in a wok or frying pan. Stir fry the bell pepper and onion for about 30 seconds. Sprinkle with salt and pepper. Add the garlic and ginger; stir fry for another 30 seconds.Add the pork to the pan. If the pork is not well seasoned, add more salt and pepper. Stir fry until the pork is heated through, about a minute or two.Pour the sauce into the pan. Stir fry until the sauce coats all the ingredients. Drizzle in the sesame seed oil. Toss a few times. Turn off the heat.Add the mango slices to the stir fry. Toss a few times to distribute.Transfer the stir fry to a serving platter. Sprinkle with scallions. Serve hot with rice.",
    "analyzedInstructions": [
        {
            "name": "",
            "steps": [
                {
                    "number": 1,
                    "step": "Stir together the hoisin sauce and peanut butter until smooth.",
                    "ingredients": [
                        {
                            "id": 16098,
                            "name": "peanut butter",
                            "localizedName": "peanut butter",
                            "image": "peanut-butter.png"
                        },
                        {
                            "id": 6175,
                            "name": "hoisin sauce",
                            "localizedName": "hoisin sauce",
                            "image": "dark-sauce.jpg"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 2,
                    "step": "Pour in enough water to make the mixture pourable but not too thin, about 4 tbsps. or so. Stir in the kalamansi juice and chopped chilies.",
                    "ingredients": [
                        {
                            "id": 11819,
                            "name": "chili pepper",
                            "localizedName": "chili pepper",
                            "image": "red-chili.jpg"
                        },
                        {
                            "id": 1019016,
                            "name": "juice",
                            "localizedName": "juice",
                            "image": "apple-juice.jpg"
                        },
                        {
                            "id": 14412,
                            "name": "water",
                            "localizedName": "water",
                            "image": "water.png"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 3,
                    "step": "Heat the cooking oil in a wok or frying pan. Stir fry the bell pepper and onion for about 30 seconds.",
                    "ingredients": [
                        {
                            "id": 10211821,
                            "name": "bell pepper",
                            "localizedName": "bell pepper",
                            "image": "bell-pepper-orange.png"
                        },
                        {
                            "id": 4582,
                            "name": "cooking oil",
                            "localizedName": "cooking oil",
                            "image": "vegetable-oil.jpg"
                        },
                        {
                            "id": 11282,
                            "name": "onion",
                            "localizedName": "onion",
                            "image": "brown-onion.png"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404645,
                            "name": "frying pan",
                            "localizedName": "frying pan",
                            "image": "pan.png"
                        },
                        {
                            "id": 404666,
                            "name": "wok",
                            "localizedName": "wok",
                            "image": "wok.png"
                        }
                    ]
                },
                {
                    "number": 4,
                    "step": "Sprinkle with salt and pepper.",
                    "ingredients": [
                        {
                            "id": 1102047,
                            "name": "salt and pepper",
                            "localizedName": "salt and pepper",
                            "image": "salt-and-pepper.jpg"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 5,
                    "step": "Add the garlic and ginger; stir fry for another 30 seconds.",
                    "ingredients": [
                        {
                            "id": 11215,
                            "name": "garlic",
                            "localizedName": "garlic",
                            "image": "garlic.png"
                        },
                        {
                            "id": 11216,
                            "name": "ginger",
                            "localizedName": "ginger",
                            "image": "ginger.png"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 6,
                    "step": "Add the pork to the pan. If the pork is not well seasoned, add more salt and pepper. Stir fry until the pork is heated through, about a minute or two.",
                    "ingredients": [
                        {
                            "id": 1102047,
                            "name": "salt and pepper",
                            "localizedName": "salt and pepper",
                            "image": "salt-and-pepper.jpg"
                        },
                        {
                            "id": 10010219,
                            "name": "pork",
                            "localizedName": "pork",
                            "image": "pork-tenderloin-raw.png"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404645,
                            "name": "frying pan",
                            "localizedName": "frying pan",
                            "image": "pan.png"
                        }
                    ]
                },
                {
                    "number": 7,
                    "step": "Pour the sauce into the pan. Stir fry until the sauce coats all the ingredients.",
                    "ingredients": [
                        {
                            "id": 0,
                            "name": "sauce",
                            "localizedName": "sauce",
                            "image": ""
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404645,
                            "name": "frying pan",
                            "localizedName": "frying pan",
                            "image": "pan.png"
                        }
                    ]
                },
                {
                    "number": 8,
                    "step": "Drizzle in the sesame seed oil. Toss a few times. Turn off the heat.",
                    "ingredients": [
                        {
                            "id": 4058,
                            "name": "sesame oil",
                            "localizedName": "sesame oil",
                            "image": "sesame-oil.png"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 9,
                    "step": "Add the mango slices to the stir fry. Toss a few times to distribute.",
                    "ingredients": [
                        {
                            "id": 9176,
                            "name": "mango",
                            "localizedName": "mango",
                            "image": "mango.jpg"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 10,
                    "step": "Transfer the stir fry to a serving platter.",
                    "ingredients": [],
                    "equipment": []
                },
                {
                    "number": 11,
                    "step": "Sprinkle with scallions.",
                    "ingredients": [
                        {
                            "id": 11291,
                            "name": "green onions",
                            "localizedName": "green onions",
                            "image": "spring-onions.jpg"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 12,
                    "step": "Serve hot with rice.",
                    "ingredients": [
                        {
                            "id": 20444,
                            "name": "rice",
                            "localizedName": "rice",
                            "image": "uncooked-white-rice.png"
                        }
                    ],
                    "equipment": []
                }
            ]
        }
    ],
    "originalId": null
}

const obj3 = {
    "vegetarian": false,
    "vegan": false,
    "glutenFree": true,
    "dairyFree": false,
    "veryHealthy": false,
    "cheap": false,
    "veryPopular": false,
    "sustainable": false,
    "lowFodmap": false,
    "weightWatcherSmartPoints": 34,
    "gaps": "no",
    "preparationMinutes": 25,
    "cookingMinutes": 80,
    "aggregateLikes": 0,
    "healthScore": 38,
    "creditsText": "Foodnetwork",
    "sourceName": "Foodnetwork",
    "pricePerServing": 870.26,
    "extendedIngredients": [
        {
            "id": 16018,
            "aisle": "Canned and Jarred",
            "image": "black-beans.jpg",
            "consistency": "SOLID",
            "name": "black beans",
            "nameClean": "canned black beans",
            "original": "1 can black beans, drained",
            "originalName": "black beans, drained",
            "amount": 1,
            "unit": "can",
            "meta": [
                "drained"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "can",
                    "unitLong": "can"
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "can",
                    "unitLong": "can"
                }
            }
        },
        {
            "id": 1041009,
            "aisle": "Cheese",
            "image": "cheddar-cheese.png",
            "consistency": "SOLID",
            "name": "cheese",
            "nameClean": "cheese",
            "original": "Grated cheese, optional",
            "originalName": "Grated cheese, optional",
            "amount": 4,
            "unit": "servings",
            "meta": [
                "grated"
            ],
            "measures": {
                "us": {
                    "amount": 4,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 4,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        },
        {
            "id": 11165,
            "aisle": "Produce;Spices and Seasonings",
            "image": "cilantro.png",
            "consistency": "SOLID",
            "name": "cilantro leaves",
            "nameClean": "cilantro",
            "original": "1/4 cup chopped cilantro leaves",
            "originalName": "chopped cilantro leaves",
            "amount": 0.25,
            "unit": "cup",
            "meta": [
                "chopped"
            ],
            "measures": {
                "us": {
                    "amount": 0.25,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 59.147,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 18363,
            "aisle": "Bakery/Bread;Pasta and Rice;Ethnic Foods",
            "image": "flour-tortilla.jpg",
            "consistency": "SOLID",
            "name": "corn tortillas",
            "nameClean": "white corn tortilla",
            "original": "4 corn tortillas",
            "originalName": "corn tortillas",
            "amount": 4,
            "unit": "",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 4,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 4,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 10011819,
            "aisle": "Produce;Ethnic Foods",
            "image": "habanero-pepper.jpg",
            "consistency": "SOLID",
            "name": "habanero chile",
            "nameClean": "habanero chili",
            "original": "1 habanero chile, seeded and chopped",
            "originalName": "habanero chile, seeded and chopped",
            "amount": 1,
            "unit": "",
            "meta": [
                "seeded",
                "chopped"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 19296,
            "aisle": "Nut butters, Jams, and Honey",
            "image": "honey.png",
            "consistency": "LIQUID",
            "name": "honey",
            "nameClean": "honey",
            "original": "1/4 cup honey",
            "originalName": "honey",
            "amount": 0.25,
            "unit": "cup",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 0.25,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 59.147,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 19296,
            "aisle": "Nut butters, Jams, and Honey",
            "image": "honey.png",
            "consistency": "LIQUID",
            "name": "honey",
            "nameClean": "honey",
            "original": "1/2 cup honey",
            "originalName": "honey",
            "amount": 0.5,
            "unit": "cup",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 0.5,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 118.294,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 11979,
            "aisle": "Canned and Jarred;Produce;Ethnic Foods",
            "image": "jalapeno-pepper.png",
            "consistency": "SOLID",
            "name": "jalapeno pepper",
            "nameClean": "jalapeno pepper",
            "original": "1 jalapeno pepper, seeded and chopped",
            "originalName": "jalapeno pepper, seeded and chopped",
            "amount": 1,
            "unit": "",
            "meta": [
                "seeded",
                "chopped"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 9152,
            "aisle": "Produce",
            "image": "lemon-juice.jpg",
            "consistency": "LIQUID",
            "name": "juice of lemon",
            "nameClean": "lemon juice",
            "original": "3 lemons, juiced",
            "originalName": "lemons, juiced",
            "amount": 3,
            "unit": "",
            "meta": [
                "juiced"
            ],
            "measures": {
                "us": {
                    "amount": 3,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 3,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 9160,
            "aisle": "Produce",
            "image": "lime-juice.png",
            "consistency": "LIQUID",
            "name": "juice of lime",
            "nameClean": "lime juice",
            "original": "3 limes, juiced",
            "originalName": "limes, juiced",
            "amount": 3,
            "unit": "",
            "meta": [
                "juiced"
            ],
            "measures": {
                "us": {
                    "amount": 3,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 3,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 9176,
            "aisle": "Produce",
            "image": "mango.jpg",
            "consistency": "SOLID",
            "name": "mango",
            "nameClean": "mango",
            "original": "1 large ripe mango, peeled and finely chopped",
            "originalName": "ripe mango, peeled and finely chopped",
            "amount": 1,
            "unit": "large",
            "meta": [
                "ripe",
                "peeled",
                "finely chopped"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "large",
                    "unitLong": "large"
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "large",
                    "unitLong": "large"
                }
            }
        },
        {
            "id": 4053,
            "aisle": "Oil, Vinegar, Salad Dressing",
            "image": "olive-oil.jpg",
            "consistency": "LIQUID",
            "name": "olive oil",
            "nameClean": "olive oil",
            "original": "1/2 cup olive oil",
            "originalName": "olive oil",
            "amount": 0.5,
            "unit": "cup",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 0.5,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 118.294,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 11282,
            "aisle": "Produce",
            "image": "brown-onion.png",
            "consistency": "SOLID",
            "name": "onion",
            "nameClean": "onion",
            "original": "1 cup finely chopped onion",
            "originalName": "finely chopped onion",
            "amount": 1,
            "unit": "cup",
            "meta": [
                "finely chopped"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "cup",
                    "unitLong": "cup"
                },
                "metric": {
                    "amount": 236.588,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 10011333,
            "aisle": "Produce",
            "image": "poblano-peppers.jpg",
            "consistency": "SOLID",
            "name": "poblano chile",
            "nameClean": "poblano pepper",
            "original": "1 poblano chile, seeded and minced",
            "originalName": "poblano chile, seeded and minced",
            "amount": 1,
            "unit": "",
            "meta": [
                "minced",
                "seeded"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 10011282,
            "aisle": "Produce",
            "image": "red-onion.png",
            "consistency": "SOLID",
            "name": "onion",
            "nameClean": "red onion",
            "original": "1 red onion, finely chopped",
            "originalName": "red onion, finely chopped",
            "amount": 1,
            "unit": "",
            "meta": [
                "red",
                "finely chopped"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "",
                    "unitLong": ""
                }
            }
        },
        {
            "id": 14096,
            "aisle": "Alcoholic Beverages",
            "image": "red-wine.jpg",
            "consistency": "LIQUID",
            "name": "red wine",
            "nameClean": "red wine",
            "original": "1/2 cup red wine",
            "originalName": "red wine",
            "amount": 0.5,
            "unit": "cup",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 0.5,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 118.294,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 1002030,
            "aisle": "Spices and Seasonings",
            "image": "pepper.jpg",
            "consistency": "SOLID",
            "name": "salt and pepper",
            "nameClean": "black pepper",
            "original": "Salt and freshly ground black pepper",
            "originalName": "Salt and freshly ground black pepper",
            "amount": 4,
            "unit": "servings",
            "meta": [
                "black",
                "freshly ground"
            ],
            "measures": {
                "us": {
                    "amount": 4,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 4,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        },
        {
            "id": 23167,
            "aisle": "Meat",
            "image": "skirt-steak.jpg",
            "consistency": "SOLID",
            "name": "skirt steak",
            "nameClean": "skirt steak",
            "original": "1 2-pound piece skirt steak",
            "originalName": "skirt steak",
            "amount": 2,
            "unit": "pound",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 2,
                    "unitShort": "lb",
                    "unitLong": "pounds"
                },
                "metric": {
                    "amount": 907.185,
                    "unitShort": "g",
                    "unitLong": "grams"
                }
            }
        },
        {
            "id": 1056,
            "aisle": "Milk, Eggs, Other Dairy",
            "image": "sour-cream.jpg",
            "consistency": "SOLID",
            "name": "cream",
            "nameClean": "sour cream",
            "original": "Sour cream, optional",
            "originalName": "Sour cream, optional",
            "amount": 4,
            "unit": "servings",
            "meta": [
                "sour"
            ],
            "measures": {
                "us": {
                    "amount": 4,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 4,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        },
        {
            "id": 16124,
            "aisle": "Ethnic Foods;Condiments",
            "image": "soy-sauce.jpg",
            "consistency": "LIQUID",
            "name": "soy sauce",
            "nameClean": "soy sauce",
            "original": "1/2 cup soy sauce",
            "originalName": "soy sauce",
            "amount": 0.5,
            "unit": "cup",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 0.5,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 118.294,
                    "unitShort": "ml",
                    "unitLong": "milliliters"
                }
            }
        },
        {
            "id": 4669,
            "aisle": "Oil, Vinegar, Salad Dressing",
            "image": "vegetable-oil.jpg",
            "consistency": "LIQUID",
            "name": "vegetable oil",
            "nameClean": "vegetable oil",
            "original": "Vegetable oil, for frying",
            "originalName": "Vegetable oil, for frying",
            "amount": 4,
            "unit": "servings",
            "meta": [
                "for frying"
            ],
            "measures": {
                "us": {
                    "amount": 4,
                    "unitShort": "servings",
                    "unitLong": "servings"
                },
                "metric": {
                    "amount": 4,
                    "unitShort": "servings",
                    "unitLong": "servings"
                }
            }
        }
    ],
    "id": 362366,
    "title": "Main Challenge: Skirt Steak Tostada with Black Beans and Mango Salsa",
    "readyInMinutes": 105,
    "servings": 4,
    "sourceUrl": "http://www.foodnetwork.com/recipes/main-challenge-skirt-steak-tostada-with-black-beans-and-mango-salsa-recipe.html",
    "image": "https://spoonacular.com/recipeImages/362366-556x370.jpeg",
    "imageType": "jpeg",
    "summary": "If you want to add more <b>Mexican</b> recipes to your repertoire, Main Challenge: Skirt Steak Tostada with Black Beans and Mango Salsa might be a recipe you should try. This hor d'oeuvre has <b>1032 calories</b>, <b>69g of protein</b>, and <b>39g of fat</b> per serving. This recipe serves 4 and costs $8.7 per serving. 1 person has made this recipe and would make it again. If you have mango, honey, vegetable oil, and a few other ingredients on hand, you can make it. From preparation to the plate, this recipe takes about <b>1 hour and 45 minutes</b>. It is brought to you by Foodnetwork. It can be enjoyed any time, but it is especially good for <b>valentin day</b>. It is a good option if you're following a <b>gluten free</b> diet. With a spoonacular <b>score of 70%</b>, this dish is good. Users who liked this recipe also liked <a href=\"https://spoonacular.com/recipes/salsa-marinated-skirt-steak-soft-tacos-with-refried-white-beans-755214\">Salsa-Marinated Skirt Steak Soft Tacos with Refried White Beans</a>, <a href=\"https://spoonacular.com/recipes/caribbean-black-beans-with-mango-salsa-761214\">Caribbean Black Beans with Mango Salsa</a>, and <a href=\"https://spoonacular.com/recipes/cuban-skirt-steak-with-tomato-escabeche-and-mango-steak-sauce-1204005\">Cuban Skirt Steak with Tomato Escabeche and Mango Steak Sauce</a>.",
    "cuisines": [
        "Mexican"
    ],
    "dishTypes": [
        "antipasti",
        "lunch",
        "main course",
        "starter",
        "snack",
        "appetizer",
        "main dish",
        "antipasto",
        "hor d'oeuvre",
        "dinner"
    ],
    "diets": [
        "gluten free"
    ],
    "occasions": [
        "valentine's day",
        "father's day"
    ],
    "winePairing": {
        "pairedWines": [
            "sparkling wine",
            "sparkling rose"
        ],
        "pairingText": "Antipasti on the menu? Try pairing with Sparkling Wine and Sparkling rosé. If you're serving a selection of appetizers, you can't go wrong with these. Both are very food friendly and complement a variety of flavors. One wine you could try is Ferrari Perle. It has 4.8 out of 5 stars and a bottle costs about 38 dollars.",
        "productMatches": [
            {
                "id": 444677,
                "title": "Ferrari Perle",
                "description": "Straw-yellow with a slight golden sheen. Intense and particularly refined with scents of almonds, apples, a slight spice and hints of bread crust. Dry, clean and elegant with a lasting smoothness. Notes of ripe apples, a pleasant yeastiness and sweet almonds.",
                "price": "$37.99",
                "imageUrl": "https://spoonacular.com/productImages/444677-312x231.jpg",
                "averageRating": 0.96,
                "ratingCount": 6,
                "score": 0.9073684210526316,
                "link": "https://click.linksynergy.com/deeplink?id=*QCiIS6t4gA&mid=2025&murl=https%3A%2F%2Fwww.wine.com%2Fproduct%2Fferrari-perle-2006%2F121828"
            }
        ]
    },
    "instructions": "For the steak: In a large shallow bowl or baking dish whisk together the soy sauce, olive oil, lemon juice, honey, onion, habanero, and salt and pepper, to taste. Add the skirt steak, cover and refrigerate. Marinate for at least 1 hour, preferably several hours.                          For the beans: In a saucepan over medium-low heat, combine all ingredients and let simmer for 20 minutes.                          For the tostadas: Heat about 3 inches of oil in a large pot to about 350 degrees F. Carefully slide 1 tortilla into the oil and fry until crisp, about 1 to 2 minutes. Remove and drain on paper towels. Repeat with the remaining tortillas.                          Preheat a grill pan or grill to medium-high. Remove the skirt steak from the bowl or baking dish and discard the marinade. Place the steak on the grill and grill about 4 to 6 minutes for medium-rare to medium. Remove from grill to a cutting board and let rest for about 5 minutes. Slice into thin pieces at a diagonal.                          To serve: Place fried tortillas on a large platter or individual plates. Spoon some of the black bean mixture in the middle of the tortillas. Top with steak slices and the Mango Salsa. Garnish with sour cream and your choice of grated cheese, if desired.                          In a bowl, combine all ingredients and set aside for 10 to 20 minutes for the flavors to marry.",
    "analyzedInstructions": [
        {
            "name": "",
            "steps": [
                {
                    "number": 1,
                    "step": "For the steak: In a large shallow bowl or baking dish whisk together the soy sauce, olive oil, lemon juice, honey, onion, habanero, and salt and pepper, to taste.",
                    "ingredients": [
                        {
                            "id": 1102047,
                            "name": "salt and pepper",
                            "localizedName": "salt and pepper",
                            "image": "salt-and-pepper.jpg"
                        },
                        {
                            "id": 9152,
                            "name": "lemon juice",
                            "localizedName": "lemon juice",
                            "image": "lemon-juice.jpg"
                        },
                        {
                            "id": 4053,
                            "name": "olive oil",
                            "localizedName": "olive oil",
                            "image": "olive-oil.jpg"
                        },
                        {
                            "id": 16124,
                            "name": "soy sauce",
                            "localizedName": "soy sauce",
                            "image": "soy-sauce.jpg"
                        },
                        {
                            "id": 19296,
                            "name": "honey",
                            "localizedName": "honey",
                            "image": "honey.png"
                        },
                        {
                            "id": 11282,
                            "name": "onion",
                            "localizedName": "onion",
                            "image": "brown-onion.png"
                        },
                        {
                            "id": 23232,
                            "name": "steak",
                            "localizedName": "steak",
                            "image": "ribeye-raw.jpg"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404646,
                            "name": "baking pan",
                            "localizedName": "baking pan",
                            "image": "roasting-pan.jpg"
                        },
                        {
                            "id": 404661,
                            "name": "whisk",
                            "localizedName": "whisk",
                            "image": "whisk.png"
                        },
                        {
                            "id": 404783,
                            "name": "bowl",
                            "localizedName": "bowl",
                            "image": "bowl.jpg"
                        }
                    ]
                },
                {
                    "number": 2,
                    "step": "Add the skirt steak, cover and refrigerate. Marinate for at least 1 hour, preferably several hours.",
                    "ingredients": [
                        {
                            "id": 23167,
                            "name": "skirt steak",
                            "localizedName": "skirt steak",
                            "image": "skirt-steak.jpg"
                        }
                    ],
                    "equipment": [],
                    "length": {
                        "number": 60,
                        "unit": "minutes"
                    }
                },
                {
                    "number": 3,
                    "step": "For the beans: In a saucepan over medium-low heat, combine all ingredients and let simmer for 20 minutes.",
                    "ingredients": [
                        {
                            "id": 0,
                            "name": "beans",
                            "localizedName": "beans",
                            "image": "kidney-beans.jpg"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404669,
                            "name": "sauce pan",
                            "localizedName": "sauce pan",
                            "image": "sauce-pan.jpg"
                        }
                    ],
                    "length": {
                        "number": 20,
                        "unit": "minutes"
                    }
                }
            ]
        },
        {
            "name": "For the tostadas",
            "steps": [
                {
                    "number": 1,
                    "step": "Heat about 3 inches of oil in a large pot to about 350 degrees F. Carefully slide 1 tortilla into the oil and fry until crisp, about 1 to 2 minutes.",
                    "ingredients": [
                        {
                            "id": 18364,
                            "name": "tortilla",
                            "localizedName": "tortilla",
                            "image": "flour-tortilla.jpg"
                        },
                        {
                            "id": 4582,
                            "name": "cooking oil",
                            "localizedName": "cooking oil",
                            "image": "vegetable-oil.jpg"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404752,
                            "name": "pot",
                            "localizedName": "pot",
                            "image": "stock-pot.jpg"
                        }
                    ],
                    "length": {
                        "number": 1,
                        "unit": "minutes"
                    }
                },
                {
                    "number": 2,
                    "step": "Remove and drain on paper towels. Repeat with the remaining tortillas.",
                    "ingredients": [
                        {
                            "id": 18364,
                            "name": "tortilla",
                            "localizedName": "tortilla",
                            "image": "flour-tortilla.jpg"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 405895,
                            "name": "paper towels",
                            "localizedName": "paper towels",
                            "image": "paper-towels.jpg"
                        }
                    ]
                },
                {
                    "number": 3,
                    "step": "Preheat a grill pan or grill to medium-high.",
                    "ingredients": [],
                    "equipment": [
                        {
                            "id": 404648,
                            "name": "grill pan",
                            "localizedName": "grill pan",
                            "image": "grill-pan.jpg"
                        },
                        {
                            "id": 404706,
                            "name": "grill",
                            "localizedName": "grill",
                            "image": "grill.jpg"
                        }
                    ]
                },
                {
                    "number": 4,
                    "step": "Remove the skirt steak from the bowl or baking dish and discard the marinade.",
                    "ingredients": [
                        {
                            "id": 23167,
                            "name": "skirt steak",
                            "localizedName": "skirt steak",
                            "image": "skirt-steak.jpg"
                        },
                        {
                            "id": 0,
                            "name": "marinade",
                            "localizedName": "marinade",
                            "image": "seasoning.png"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404646,
                            "name": "baking pan",
                            "localizedName": "baking pan",
                            "image": "roasting-pan.jpg"
                        },
                        {
                            "id": 404783,
                            "name": "bowl",
                            "localizedName": "bowl",
                            "image": "bowl.jpg"
                        }
                    ]
                },
                {
                    "number": 5,
                    "step": "Place the steak on the grill and grill about 4 to 6 minutes for medium-rare to medium.",
                    "ingredients": [
                        {
                            "id": 23232,
                            "name": "steak",
                            "localizedName": "steak",
                            "image": "ribeye-raw.jpg"
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404706,
                            "name": "grill",
                            "localizedName": "grill",
                            "image": "grill.jpg"
                        }
                    ],
                    "length": {
                        "number": 4,
                        "unit": "minutes"
                    }
                },
                {
                    "number": 6,
                    "step": "Remove from grill to a cutting board and let rest for about 5 minutes. Slice into thin pieces at a diagonal.",
                    "ingredients": [],
                    "equipment": [
                        {
                            "id": 404716,
                            "name": "cutting board",
                            "localizedName": "cutting board",
                            "image": "cutting-board.jpg"
                        },
                        {
                            "id": 404706,
                            "name": "grill",
                            "localizedName": "grill",
                            "image": "grill.jpg"
                        }
                    ],
                    "length": {
                        "number": 5,
                        "unit": "minutes"
                    }
                }
            ]
        },
        {
            "name": "To serve",
            "steps": [
                {
                    "number": 1,
                    "step": "Place fried tortillas on a large platter or individual plates. Spoon some of the black bean mixture in the middle of the tortillas. Top with steak slices and the Mango Salsa.",
                    "ingredients": [
                        {
                            "id": 18364,
                            "name": "tortilla",
                            "localizedName": "tortilla",
                            "image": "flour-tortilla.jpg"
                        },
                        {
                            "id": 9176,
                            "name": "mango",
                            "localizedName": "mango",
                            "image": "mango.jpg"
                        },
                        {
                            "id": 6164,
                            "name": "salsa",
                            "localizedName": "salsa",
                            "image": "salsa.png"
                        },
                        {
                            "id": 23232,
                            "name": "steak",
                            "localizedName": "steak",
                            "image": "ribeye-raw.jpg"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 2,
                    "step": "Garnish with sour cream and your choice of grated cheese, if desired.",
                    "ingredients": [
                        {
                            "id": 1056,
                            "name": "sour cream",
                            "localizedName": "sour cream",
                            "image": "sour-cream.jpg"
                        },
                        {
                            "id": 1041009,
                            "name": "cheese",
                            "localizedName": "cheese",
                            "image": "cheddar-cheese.png"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 3,
                    "step": "In a bowl, combine all ingredients and set aside for 10 to 20 minutes for the flavors to marry.",
                    "ingredients": [],
                    "equipment": [
                        {
                            "id": 404783,
                            "name": "bowl",
                            "localizedName": "bowl",
                            "image": "bowl.jpg"
                        }
                    ],
                    "length": {
                        "number": 10,
                        "unit": "minutes"
                    }
                }
            ]
        }
    ],
    "originalId": null
}

// displayMeal(obj1);
// displayMeal(obj2);
// displayMeal(obj3);

//generateMealFromCalories(1600, "main course");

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

//generateMealFromCalories(2000, "main course");

//generateMealFromCalories(4000, "main course");

//generateMealFromCalories(12000, "main course");