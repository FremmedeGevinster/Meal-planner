# Meal Planner

A meal planner that finds recipes matching your calorie target, with support for diets and allergies. It also includes a weight tracker with a graph of your progress.

Built with plain JavaScript, HTML and CSS, using the [Spoonacular API](https://spoonacular.com/food-api) for recipes and nutrition.

This is a small hobby project from February 2023, which I cleaned up in December 2026.

## Screenshots

![Generated meals](screenshots/meals.png)
![Weight tracker](screenshots/weight-tracker.png)

## Features

- Generates meals from a calorie target and meal type
- Shows the ingredients and instructions when you hover over or click a recipe card, and also lists them below each card
- Filters by diet and allergies
- Adjusts the number of portions for meals over 1200 kcal
- Compares two calorie counts for each recipe and skips recipes where they don't match
- Tracks weight over time in a graph, saved in the browser
- Acceptable calorie deviation per meal (default at 50+- kcal).

## Built with

- JavaScript (ES modules, no framework)
- HTML and CSS
- [Chart.js](https://www.chartjs.org/) for the weight graph
- [Spoonacular API](https://spoonacular.com/food-api) for recipe data

## Running it locally

You need a free [Spoonacular API key](https://spoonacular.com/food-api/console).

1. Clone the repository.
2. Copy `config.example.js` and name the copy `config.js`.
3. Add your API key to `config.js`.
4. Start a local server, such as the Live Server extension in VS Code, and open `index.html` through it. Opening the file directly won't work, because browsers block ES modules on `file://`.

The free Spoonacular plan has a daily limit.

## Project history

**Original version (February 2023):** designed and coded entirely by me, without any AI.

**Updated version (December 2026):** I came back to clean up the code, with some help from AI for reviewing it, finding bugs and writing some of the code. I made many of the changes myself. The main ones were:

- **Fewer API calls:** removed a duplicate nutrition request and a separate recipe request. This cut the estimated API cost per meal by about 30%.
- **One request function:** replaced repeated fetch code and four hand-built URLs with a single helper.
- **Error handling:** API errors and empty results now show a message instead of crashing the app.
- **API migration:** moved from RapidAPI to using Spoonacular directly.
- **Bug fixes:** fixed the diet filter, and weight tracker dates that broke from October to December.

## Known limitations

- There is no live demo. The app calls the API from the browser, so a public version would expose the API key. A small backend would solve this.
- Some recipes have different calorie counts in different parts of the API. Checking for this makes results more reliable, but uses extra requests.
- Allergy filtering relies on Spoonacular's data. Always check the ingredients yourself if you have an allergy.