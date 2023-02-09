let mealWrapper = document.querySelector(".mealWrapper");
let calorieGoal = document.getElementById("calorieGoal");
let save = document.getElementById("save");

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


const meals = {
    "meals": [
        {
            "id": 640965,
            "imageType": "jpg",
            "title": "Crushed Lentil Soup- Granola Style",
            "readyInMinutes": 45,
            "servings": 1,
            "sourceUrl": "https://spoonacular.com/crushed-lentil-soup-granola-style-640965"
        },
        {
            "id": 1697535,
            "imageType": "jpg",
            "title": "Panera Spicy Thai Salad",
            "readyInMinutes": 20,
            "servings": 4,
            "sourceUrl": "https://spoonacular.com/panera-spicy-thai-salad-1697535"
        },
        {
            "id": 1697579,
            "imageType": "jpg",
            "title": "Rigatoni al Forno",
            "readyInMinutes": 60,
            "servings": 4,
            "sourceUrl": "https://spoonacular.com/rigatoni-al-forno-1697579"
        }
    ],
    "nutrients": {
        "calories": 2800.19,
        "protein": 164.77,
        "fat": 134.45,
        "carbohydrates": 242.28
    }
}
const meal1Nut = {
    "calories": "830k",
    "carbs": "103g",
    "fat": "43g",
    "protein": "9g",
    "bad": [
        {
            "title": "Calories",
            "amount": "830k",
            "indented": false,
            "percentOfDailyNeeds": 41.5
        },
        {
            "title": "Fat",
            "amount": "43g",
            "indented": false,
            "percentOfDailyNeeds": 66.57
        },
        {
            "title": "Saturated Fat",
            "amount": "6g",
            "indented": true,
            "percentOfDailyNeeds": 38.1
        },
        {
            "title": "Carbohydrates",
            "amount": "103g",
            "indented": false,
            "percentOfDailyNeeds": 34.34
        },
        {
            "title": "Sugar",
            "amount": "10g",
            "indented": true,
            "percentOfDailyNeeds": 12.08
        },
        {
            "title": "Cholesterol",
            "amount": "0.0mg",
            "indented": false,
            "percentOfDailyNeeds": 0
        },
        {
            "title": "Sodium",
            "amount": "222mg",
            "indented": false,
            "percentOfDailyNeeds": 9.68
        }
    ],
    "good": [
        {
            "title": "Protein",
            "amount": "9g",
            "indented": false,
            "percentOfDailyNeeds": 19.87
        },
        {
            "title": "Vitamin A",
            "amount": "21467IU",
            "indented": false,
            "percentOfDailyNeeds": 429.34
        },
        {
            "title": "Manganese",
            "amount": "1mg",
            "indented": false,
            "percentOfDailyNeeds": 81.97
        },
        {
            "title": "Vitamin C",
            "amount": "41mg",
            "indented": false,
            "percentOfDailyNeeds": 50.48
        },
        {
            "title": "Vitamin E",
            "amount": "7mg",
            "indented": false,
            "percentOfDailyNeeds": 47.95
        },
        {
            "title": "Vitamin K",
            "amount": "43µg",
            "indented": false,
            "percentOfDailyNeeds": 41.83
        },
        {
            "title": "Copper",
            "amount": "0.74mg",
            "indented": false,
            "percentOfDailyNeeds": 36.83
        },
        {
            "title": "Vitamin B6",
            "amount": "0.66mg",
            "indented": false,
            "percentOfDailyNeeds": 32.85
        },
        {
            "title": "Fiber",
            "amount": "6g",
            "indented": false,
            "percentOfDailyNeeds": 26.92
        },
        {
            "title": "Selenium",
            "amount": "17µg",
            "indented": false,
            "percentOfDailyNeeds": 24.28
        },
        {
            "title": "Potassium",
            "amount": "761mg",
            "indented": false,
            "percentOfDailyNeeds": 21.75
        },
        {
            "title": "Phosphorus",
            "amount": "203mg",
            "indented": false,
            "percentOfDailyNeeds": 20.39
        },
        {
            "title": "Magnesium",
            "amount": "78mg",
            "indented": false,
            "percentOfDailyNeeds": 19.57
        },
        {
            "title": "Calcium",
            "amount": "193mg",
            "indented": false,
            "percentOfDailyNeeds": 19.31
        },
        {
            "title": "Vitamin B5",
            "amount": "1mg",
            "indented": false,
            "percentOfDailyNeeds": 15.64
        },
        {
            "title": "Vitamin B1",
            "amount": "0.23mg",
            "indented": false,
            "percentOfDailyNeeds": 15.42
        },
        {
            "title": "Vitamin B3",
            "amount": "3mg",
            "indented": false,
            "percentOfDailyNeeds": 15.14
        },
        {
            "title": "Folate",
            "amount": "57µg",
            "indented": false,
            "percentOfDailyNeeds": 14.47
        },
        {
            "title": "Zinc",
            "amount": "1mg",
            "indented": false,
            "percentOfDailyNeeds": 12.77
        },
        {
            "title": "Iron",
            "amount": "1mg",
            "indented": false,
            "percentOfDailyNeeds": 10.75
        },
        {
            "title": "Vitamin B2",
            "amount": "0.17mg",
            "indented": false,
            "percentOfDailyNeeds": 9.97
        }
    ],
    "expires": 1633938052407,
    "isStale": true
}

const meal2Nut = {
    "calories": "1105k",
    "carbs": "36g",
    "fat": "62g",
    "protein": "103g",
    "bad": [
        {
            "title": "Calories",
            "amount": "1105k",
            "indented": false,
            "percentOfDailyNeeds": 55.28
        },
        {
            "title": "Fat",
            "amount": "62g",
            "indented": false,
            "percentOfDailyNeeds": 96.88
        },
        {
            "title": "Saturated Fat",
            "amount": "16g",
            "indented": true,
            "percentOfDailyNeeds": 101.55
        },
        {
            "title": "Carbohydrates",
            "amount": "36g",
            "indented": false,
            "percentOfDailyNeeds": 12.28
        },
        {
            "title": "Sugar",
            "amount": "19g",
            "indented": true,
            "percentOfDailyNeeds": 21.44
        },
        {
            "title": "Cholesterol",
            "amount": "327mg",
            "indented": false,
            "percentOfDailyNeeds": 109.01
        },
        {
            "title": "Sodium",
            "amount": "2407mg",
            "indented": false,
            "percentOfDailyNeeds": 104.65
        }
    ],
    "good": [
        {
            "title": "Protein",
            "amount": "103g",
            "indented": false,
            "percentOfDailyNeeds": 207.9
        },
        {
            "title": "Vitamin A",
            "amount": "27101IU",
            "indented": false,
            "percentOfDailyNeeds": 542.02
        },
        {
            "title": "Vitamin K",
            "amount": "196µg",
            "indented": false,
            "percentOfDailyNeeds": 187.1
        },
        {
            "title": "Vitamin C",
            "amount": "111mg",
            "indented": false,
            "percentOfDailyNeeds": 135.58
        },
        {
            "title": "Folate",
            "amount": "403µg",
            "indented": false,
            "percentOfDailyNeeds": 100.88
        },
        {
            "title": "Manganese",
            "amount": "1mg",
            "indented": false,
            "percentOfDailyNeeds": 71.2
        },
        {
            "title": "Vitamin E",
            "amount": "6mg",
            "indented": false,
            "percentOfDailyNeeds": 46.02
        },
        {
            "title": "Fiber",
            "amount": "11g",
            "indented": false,
            "percentOfDailyNeeds": 45.28
        },
        {
            "title": "Vitamin B6",
            "amount": "0.75mg",
            "indented": false,
            "percentOfDailyNeeds": 37.34
        },
        {
            "title": "Potassium",
            "amount": "1298mg",
            "indented": false,
            "percentOfDailyNeeds": 37.1
        },
        {
            "title": "Phosphorus",
            "amount": "367mg",
            "indented": false,
            "percentOfDailyNeeds": 36.72
        },
        {
            "title": "Magnesium",
            "amount": "135mg",
            "indented": false,
            "percentOfDailyNeeds": 33.95
        },
        {
            "title": "Vitamin B1",
            "amount": "0.49mg",
            "indented": false,
            "percentOfDailyNeeds": 32.77
        },
        {
            "title": "Vitamin B3",
            "amount": "6mg",
            "indented": false,
            "percentOfDailyNeeds": 32.36
        },
        {
            "title": "Vitamin B2",
            "amount": "0.54mg",
            "indented": false,
            "percentOfDailyNeeds": 31.79
        },
        {
            "title": "Copper",
            "amount": "0.49mg",
            "indented": false,
            "percentOfDailyNeeds": 24.47
        },
        {
            "title": "Iron",
            "amount": "4mg",
            "indented": false,
            "percentOfDailyNeeds": 23.83
        },
        {
            "title": "Selenium",
            "amount": "14µg",
            "indented": false,
            "percentOfDailyNeeds": 20.27
        },
        {
            "title": "Zinc",
            "amount": "2mg",
            "indented": false,
            "percentOfDailyNeeds": 18.56
        },
        {
            "title": "Calcium",
            "amount": "162mg",
            "indented": false,
            "percentOfDailyNeeds": 16.2
        },
        {
            "title": "Vitamin B5",
            "amount": "1mg",
            "indented": false,
            "percentOfDailyNeeds": 13.76
        },
        {
            "title": "Vitamin B12",
            "amount": "0.3µg",
            "indented": false,
            "percentOfDailyNeeds": 4.93
        },
        {
            "title": "Vitamin D",
            "amount": "0.24µg",
            "indented": false,
            "percentOfDailyNeeds": 1.58
        }
    ],
    "expires": 1651464297825,
    "isStale": true
}

const meal3Nut = {
    "calories": "941k",
    "carbs": "67g",
    "fat": "51g",
    "protein": "53g",
    "bad": [
        {
            "title": "Calories",
            "amount": "941k",
            "indented": false,
            "percentOfDailyNeeds": 47.07
        },
        {
            "title": "Fat",
            "amount": "51g",
            "indented": false,
            "percentOfDailyNeeds": 79.34
        },
        {
            "title": "Saturated Fat",
            "amount": "22g",
            "indented": true,
            "percentOfDailyNeeds": 139.12
        },
        {
            "title": "Carbohydrates",
            "amount": "67g",
            "indented": false,
            "percentOfDailyNeeds": 22.59
        },
        {
            "title": "Sugar",
            "amount": "15g",
            "indented": true,
            "percentOfDailyNeeds": 17.07
        },
        {
            "title": "Cholesterol",
            "amount": "154mg",
            "indented": false,
            "percentOfDailyNeeds": 51.6
        },
        {
            "title": "Sodium",
            "amount": "1499mg",
            "indented": false,
            "percentOfDailyNeeds": 65.2
        }
    ],
    "good": [
        {
            "title": "Protein",
            "amount": "53g",
            "indented": false,
            "percentOfDailyNeeds": 106.54
        },
        {
            "title": "Selenium",
            "amount": "69µg",
            "indented": false,
            "percentOfDailyNeeds": 99.16
        },
        {
            "title": "Phosphorus",
            "amount": "799mg",
            "indented": false,
            "percentOfDailyNeeds": 79.98
        },
        {
            "title": "Calcium",
            "amount": "712mg",
            "indented": false,
            "percentOfDailyNeeds": 71.27
        },
        {
            "title": "Vitamin B12",
            "amount": "4µg",
            "indented": false,
            "percentOfDailyNeeds": 67.28
        },
        {
            "title": "Zinc",
            "amount": "8mg",
            "indented": false,
            "percentOfDailyNeeds": 58.09
        },
        {
            "title": "Manganese",
            "amount": "1mg",
            "indented": false,
            "percentOfDailyNeeds": 55.1
        },
        {
            "title": "Vitamin K",
            "amount": "52µg",
            "indented": false,
            "percentOfDailyNeeds": 50.42
        },
        {
            "title": "Vitamin B6",
            "amount": "0.91mg",
            "indented": false,
            "percentOfDailyNeeds": 45.53
        },
        {
            "title": "Vitamin B3",
            "amount": "9mg",
            "indented": false,
            "percentOfDailyNeeds": 45.03
        },
        {
            "title": "Potassium",
            "amount": "1377mg",
            "indented": false,
            "percentOfDailyNeeds": 39.36
        },
        {
            "title": "Iron",
            "amount": "6mg",
            "indented": false,
            "percentOfDailyNeeds": 38.44
        },
        {
            "title": "Vitamin B2",
            "amount": "0.62mg",
            "indented": false,
            "percentOfDailyNeeds": 36.37
        },
        {
            "title": "Copper",
            "amount": "0.72mg",
            "indented": false,
            "percentOfDailyNeeds": 35.94
        },
        {
            "title": "Vitamin C",
            "amount": "29mg",
            "indented": false,
            "percentOfDailyNeeds": 35.18
        },
        {
            "title": "Vitamin E",
            "amount": "5mg",
            "indented": false,
            "percentOfDailyNeeds": 34.17
        },
        {
            "title": "Magnesium",
            "amount": "126mg",
            "indented": false,
            "percentOfDailyNeeds": 31.74
        },
        {
            "title": "Fiber",
            "amount": "7g",
            "indented": false,
            "percentOfDailyNeeds": 29.22
        },
        {
            "title": "Vitamin A",
            "amount": "1414IU",
            "indented": false,
            "percentOfDailyNeeds": 28.28
        },
        {
            "title": "Vitamin B1",
            "amount": "0.31mg",
            "indented": false,
            "percentOfDailyNeeds": 20.88
        },
        {
            "title": "Vitamin B5",
            "amount": "1mg",
            "indented": false,
            "percentOfDailyNeeds": 16.68
        },
        {
            "title": "Folate",
            "amount": "63µg",
            "indented": false,
            "percentOfDailyNeeds": 15.76
        },
        {
            "title": "Vitamin D",
            "amount": "0.48µg",
            "indented": false,
            "percentOfDailyNeeds": 3.21
        }
    ],
    "expires": 1643976889709,
    "isStale": true
}





const meal1Total = {
    "vegetarian": true,
    "vegan": true,
    "glutenFree": true,
    "dairyFree": true,
    "veryHealthy": false,
    "cheap": false,
    "veryPopular": false,
    "sustainable": false,
    "lowFodmap": false,
    "weightWatcherSmartPoints": 24,
    "gaps": "no",
    "preparationMinutes": -1,
    "cookingMinutes": -1,
    "aggregateLikes": 1,
    "healthScore": 55,
    "creditsText": "Foodista.com – The Cooking Encyclopedia Everyone Can Edit",
    "license": "CC BY 3.0",
    "sourceName": "Foodista",
    "pricePerServing": 233.94,
    "extendedIngredients": [
        {
            "id": 4053,
            "aisle": "Oil, Vinegar, Salad Dressing",
            "image": "olive-oil.jpg",
            "consistency": "LIQUID",
            "name": "olive oil",
            "nameClean": "olive oil",
            "original": "3 tablespoons olive oil",
            "originalName": "olive oil",
            "amount": 3,
            "unit": "tablespoons",
            "meta": [],
            "measures": {
                "us": {
                    "amount": 3,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
                },
                "metric": {
                    "amount": 3,
                    "unitShort": "Tbsps",
                    "unitLong": "Tbsps"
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
            "original": "1/8 cup chopped garlic",
            "originalName": "chopped garlic",
            "amount": 0.125,
            "unit": "cup",
            "meta": [
                "chopped"
            ],
            "measures": {
                "us": {
                    "amount": 0.125,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 29.573,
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
            "original": "1 small onion chopped",
            "originalName": "onion chopped",
            "amount": 1,
            "unit": "small",
            "meta": [
                "chopped"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "small",
                    "unitLong": "small"
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "small",
                    "unitLong": "small"
                }
            }
        },
        {
            "id": 11124,
            "aisle": "Produce",
            "image": "sliced-carrot.png",
            "consistency": "SOLID",
            "name": "carrot",
            "nameClean": "carrot",
            "original": "1 cup chopped carrot",
            "originalName": "chopped carrot",
            "amount": 1,
            "unit": "cup",
            "meta": [
                "chopped"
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
            "id": 14412,
            "aisle": "Beverages",
            "image": "water.png",
            "consistency": "LIQUID",
            "name": "water",
            "nameClean": "water",
            "original": "10 cups broth or water (broth can be chicken",
            "originalName": "broth or water (broth can be chicken",
            "amount": 10,
            "unit": "cups",
            "meta": [
                "canned"
            ],
            "measures": {
                "us": {
                    "amount": 10,
                    "unitShort": "cups",
                    "unitLong": "cups"
                },
                "metric": {
                    "amount": 2.366,
                    "unitShort": "l",
                    "unitLong": "liters"
                }
            }
        },
        {
            "id": 10220444,
            "aisle": "Pasta and Rice",
            "image": "rice-white-long-grain-or-basmatii-cooked.jpg",
            "consistency": "SOLID",
            "name": "rice",
            "nameClean": "long grain rice",
            "original": "1/2 cup long grain rice",
            "originalName": "long grain rice",
            "amount": 0.5,
            "unit": "cup",
            "meta": [
                "long grain"
            ],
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
            "id": 9152,
            "aisle": "Produce",
            "image": "lemon-juice.jpg",
            "consistency": "LIQUID",
            "name": "lemon juice",
            "nameClean": "lemon juice",
            "original": "1/4 cup fresh lemon juice",
            "originalName": "fresh lemon juice",
            "amount": 0.25,
            "unit": "cup",
            "meta": [
                "fresh"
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
            "id": 1002030,
            "aisle": "Spices and Seasonings",
            "image": "pepper.jpg",
            "consistency": "SOLID",
            "name": "pepper",
            "nameClean": "black pepper",
            "original": "1/4 teaspoon black pepper",
            "originalName": "black pepper",
            "amount": 0.25,
            "unit": "teaspoon",
            "meta": [
                "black"
            ],
            "measures": {
                "us": {
                    "amount": 0.25,
                    "unitShort": "tsps",
                    "unitLong": "teaspoons"
                },
                "metric": {
                    "amount": 0.25,
                    "unitShort": "tsps",
                    "unitLong": "teaspoons"
                }
            }
        },
        {
            "id": 1032009,
            "aisle": "Spices and Seasonings",
            "image": "red-pepper-flakes.jpg",
            "consistency": "SOLID",
            "name": "pepper flakes",
            "nameClean": "red pepper flakes",
            "original": "1/8 teaspoon red pepper flakes",
            "originalName": "red pepper flakes",
            "amount": 0.125,
            "unit": "teaspoon",
            "meta": [
                "red"
            ],
            "measures": {
                "us": {
                    "amount": 0.125,
                    "unitShort": "tsps",
                    "unitLong": "teaspoons"
                },
                "metric": {
                    "amount": 0.125,
                    "unitShort": "tsps",
                    "unitLong": "teaspoons"
                }
            }
        },
        {
            "id": 10211111,
            "aisle": "Ethnic Foods;Spices and Seasonings",
            "image": "dried-sumac.jpg",
            "consistency": "SOLID",
            "name": "cilantro and sumac as a garnish",
            "nameClean": "sumac",
            "original": "Chopped cilantro and sumac as a garnish",
            "originalName": "Chopped cilantro and sumac as a garnish",
            "amount": 1,
            "unit": "serving",
            "meta": [
                "chopped"
            ],
            "measures": {
                "us": {
                    "amount": 1,
                    "unitShort": "serving",
                    "unitLong": "serving"
                },
                "metric": {
                    "amount": 1,
                    "unitShort": "serving",
                    "unitLong": "serving"
                }
            }
        }
    ],
    "id": 640965,
    "title": "Crushed Lentil Soup- Granola Style",
    "readyInMinutes": 45,
    "servings": 1,
    "sourceUrl": "https://www.foodista.com/recipe/7PZBMJLD/crushed-lentil-soup-granola-style",
    "image": "https://spoonacular.com/recipeImages/640965-556x370.jpg",
    "imageType": "jpg",
    "summary": "You can never have too many breakfast recipes, so give Crushed Lentil Soup- Granola Style a try. One portion of this dish contains roughly <b>10g of protein</b>, <b>43g of fat</b>, and a total of <b>830 calories</b>. For <b>$2.34 per serving</b>, this recipe <b>covers 26%</b> of your daily requirements of vitamins and minerals. This recipe serves 1. 1 person found this recipe to be yummy and satisfying. <b>Autumn</b> will be even more special with this recipe. Head to the store and pick up lemon juice, carrot, water, and a few other things to make it today. It is brought to you by Foodista. It is a good option if you're following a <b>gluten free, dairy free, lacto ovo vegetarian, and vegan</b> diet. From preparation to the plate, this recipe takes around <b>45 minutes</b>. Taking all factors into account, this recipe <b>earns a spoonacular score of 81%</b>, which is spectacular. If you like this recipe, you might also like recipes such as <a href=\"https://spoonacular.com/recipes/italian-style-lentil-soup-378444\">Italian-Style Lentil Soup</a>, <a href=\"https://spoonacular.com/recipes/colombian-style-lentil-soup-sopa-de-lentejas-226151\">COLOMBIAN-STYLE LENTIL SOUP (SOPA DE LENTEJAS)</a>, and <a href=\"https://spoonacular.com/recipes/colombian-style-lentil-soup-sopa-de-lentejas-1220231\">COLOMBIAN-STYLE LENTIL SOUP (SOPA DE LENTEJAS)</a>.",
    "cuisines": [],
    "dishTypes": [
        "morning meal",
        "brunch",
        "breakfast"
    ],
    "diets": [
        "gluten free",
        "dairy free",
        "lacto ovo vegetarian",
        "vegan"
    ],
    "occasions": [
        "fall",
        "winter"
    ],
    "winePairing": {
        "pairedWines": [],
        "pairingText": "",
        "productMatches": []
    },
    "instructions": "In an enamel 5 quart dutch oven (or large soup pot) drizzle olive oil and heat. Add the chopped garlic and fry until it browns and becomes very fragment. Add the chopped onion and carrots- saut until tender.\nAdd 6 cups of broth and red lentils. Stir, put on lid, and simmer for about 20 minutes or until the lentils are tender.\nAdd fresh lemon juice, 2 additional cups of broth and 1/2 cup of rice. Simmer until the rice is tender. The time will vary based on the variety of rice.\nFeel free to the remaining liquid, more if necessary, until the soup is the consistency desired.\nI added two additional cups of liquid after the soup was done cooking so it was too thick. In an effort to reduce sodium I purchase the lowest sodium chicken broth and use about two cups of water. If the soup seems to need additional flavor or salt I add chicken bouillon to taste.\nServe with chopped cilantro and sumac.",
    "analyzedInstructions": [
        {
            "name": "",
            "steps": [
                {
                    "number": 1,
                    "step": "In an enamel 5 quart dutch oven (or large soup pot) drizzle olive oil and heat.",
                    "ingredients": [
                        {
                            "id": 4053,
                            "name": "olive oil",
                            "localizedName": "olive oil",
                            "image": "olive-oil.jpg"
                        },
                        {
                            "id": 0,
                            "name": "soup",
                            "localizedName": "soup",
                            "image": ""
                        }
                    ],
                    "equipment": [
                        {
                            "id": 404667,
                            "name": "dutch oven",
                            "localizedName": "dutch oven",
                            "image": "dutch-oven.jpg"
                        }
                    ]
                },
                {
                    "number": 2,
                    "step": "Add the chopped garlic and fry until it browns and becomes very fragment.",
                    "ingredients": [
                        {
                            "id": 11215,
                            "name": "garlic",
                            "localizedName": "garlic",
                            "image": "garlic.png"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 3,
                    "step": "Add the chopped onion and carrots- saut until tender.",
                    "ingredients": [
                        {
                            "id": 11124,
                            "name": "carrot",
                            "localizedName": "carrot",
                            "image": "sliced-carrot.png"
                        },
                        {
                            "id": 11282,
                            "name": "onion",
                            "localizedName": "onion",
                            "image": "brown-onion.png"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 4,
                    "step": "Add 6 cups of broth and red lentils. Stir, put on lid, and simmer for about 20 minutes or until the lentils are tender.",
                    "ingredients": [
                        {
                            "id": 10016069,
                            "name": "red lentils",
                            "localizedName": "red lentils",
                            "image": "red-lentils.png"
                        },
                        {
                            "id": 10316069,
                            "name": "lentils",
                            "localizedName": "lentils",
                            "image": "lentils-brown.jpg"
                        },
                        {
                            "id": 1006615,
                            "name": "broth",
                            "localizedName": "broth",
                            "image": "chicken-broth.png"
                        }
                    ],
                    "equipment": [],
                    "length": {
                        "number": 20,
                        "unit": "minutes"
                    }
                },
                {
                    "number": 5,
                    "step": "Add fresh lemon juice, 2 additional cups of broth and 1/2 cup of rice. Simmer until the rice is tender. The time will vary based on the variety of rice.",
                    "ingredients": [
                        {
                            "id": 9152,
                            "name": "lemon juice",
                            "localizedName": "lemon juice",
                            "image": "lemon-juice.jpg"
                        },
                        {
                            "id": 1006615,
                            "name": "broth",
                            "localizedName": "broth",
                            "image": "chicken-broth.png"
                        },
                        {
                            "id": 20444,
                            "name": "rice",
                            "localizedName": "rice",
                            "image": "uncooked-white-rice.png"
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 6,
                    "step": "Feel free to the remaining liquid, more if necessary, until the soup is the consistency desired.",
                    "ingredients": [
                        {
                            "id": 0,
                            "name": "soup",
                            "localizedName": "soup",
                            "image": ""
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 7,
                    "step": "I added two additional cups of liquid after the soup was done cooking so it was too thick. In an effort to reduce sodium I purchase the lowest sodium chicken broth and use about two cups of water. If the soup seems to need additional flavor or salt I add chicken bouillon to taste.",
                    "ingredients": [
                        {
                            "id": 6480,
                            "name": "chicken bouillon",
                            "localizedName": "chicken bouillon",
                            "image": "stock-cube.jpg"
                        },
                        {
                            "id": 6194,
                            "name": "chicken broth",
                            "localizedName": "chicken broth",
                            "image": "chicken-broth.png"
                        },
                        {
                            "id": 14412,
                            "name": "water",
                            "localizedName": "water",
                            "image": "water.png"
                        },
                        {
                            "id": 2047,
                            "name": "salt",
                            "localizedName": "salt",
                            "image": "salt.jpg"
                        },
                        {
                            "id": 0,
                            "name": "soup",
                            "localizedName": "soup",
                            "image": ""
                        }
                    ],
                    "equipment": []
                },
                {
                    "number": 8,
                    "step": "Serve with chopped cilantro and sumac.",
                    "ingredients": [
                        {
                            "id": 11165,
                            "name": "cilantro",
                            "localizedName": "cilantro",
                            "image": "cilantro.png"
                        },
                        {
                            "id": 10211111,
                            "name": "sumac",
                            "localizedName": "sumac",
                            "image": "dried-sumac.jpg"
                        }
                    ],
                    "equipment": []
                }
            ]
        }
    ],
    "originalId": null,
    "spoonacularSourceUrl": "https://spoonacular.com/crushed-lentil-soup-granola-style-640965"
}

const newItem = makeMealCard();




function generateCalories(mealCard, calorieObject) {
    mealCard.querySelector(".food-macros").innerHTML = calorieObject.calories.split("k")[0] + " kcal : " + calorieObject.protein.split("g")[0] + "P " + calorieObject.carbs.split("g")[0] + "C " + calorieObject.fat.split("g")[0] + "F";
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

function generateInstructions(mealCard, instructions) {
    const instructionArr = instructions.split("\n");
    let div = document.createElement("div");
    let ol = document.createElement("ol");
    instructionArr.forEach(instructionsObject => {
        let li = document.createElement("li");
        let p = document.createElement("p");
        p.innerHTML = instructionsObject;
        li.appendChild(p);
        ol.appendChild(li);
    });
    div.appendChild(ol);
    mealCard.querySelector(".instructions").appendChild(div);

}

function displayMeal(MealTotal) {
    const newMealCard = makeMealCard();
    //generateCalories(newMealCard, meal1Nut);
    generateTitleImg(newMealCard, MealTotal.title, MealTotal.image);
    generateIngredients(newMealCard, MealTotal.extendedIngredients);
    generateInstructions(newMealCard, MealTotal.instructions);
    mealWrapper.appendChild(newMealCard);
}

async function fetchObjects(calories) {
    let MealPlanObject;
    let MealTotalObjects;

    const optionsMealPlan = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    await fetch('https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/mealplans/generate?timeFrame=day&targetCalories=2800', optionsMealPlan)
    .then(response => response.json())
    .then(response => MealPlanObject = response)
    .catch(err => console.error(err));

    const IDArr = [];
    await MealPlanObject.meals.forEach(meal => {
        IDArr.push(meal.id);
    });
    
    const totalOptions = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '363ac49b8emsh6012e27c97d6ee5p10ad12jsn7e6ef5daf092',
            'X-RapidAPI-Host': 'spoonacular-recipe-food-nutrition-v1.p.rapidapi.com'
        }
    };
    
    await fetch(`https://spoonacular-recipe-food-nutrition-v1.p.rapidapi.com/recipes/informationBulk?ids=${IDArr[0]}%2C${IDArr[1]}%2C${IDArr[2]}`, totalOptions)
    .then(response => response.json())
    .then(response => MealTotalObjects = response)
    .catch(err => console.error(err));

    MealTotalObjects.forEach(mealTotOjb => {
        displayMeal(mealTotOjb);
    });

}

save.addEventListener("click", function() {
    let num = Number(calorieGoal.value);
    if (calorieGoal.value <= 1000 || calorieGoal.value >= 3000) {
        alert("Input calories between 1000 and 3000")
    } else if (isNaN(num)) {
        alert("Not a number!");
    } else {
        fetchObjects(num);
    }
    calorieGoal.value = null;
});