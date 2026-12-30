const weightInput = document.getElementById("weightInput");
const dateInput = document.getElementById("dateInput");
const updateButton = document.getElementById("updateButton");
const removeInput = document.getElementById("removeInput");
const removeButton = document.getElementById("removeButton");

const ctx = document.getElementById("myChart");

// SETUP:
const data = {

  datasets: [{
    label: 'Your weight',
    data: [
        
    ],
    fill: true,
    borderColor: '#FFC20D',
    tension: 0.2,
    backgroundColor: "#212121"
  }]
};

// CONFIG:
const config = {
    type: 'line',
    data: data,
    options: {
        scales: {
            x: {
                type: "time",
                time: {
                    unit: "day"
                }
            },
            y: {
                title: {
                    display: true,
                    text: "Kilogram"
                }
            }
        }
    }
  };

// RENDER:
const myChart = new Chart(ctx, config);
loadLocalFiles();

// Adding weight to the graph
function addWeight(chart, weight, date=0) {
    const oldDate = chart.data.datasets[0].data;
    if (date == 0) { // If no date added, use the current day
        date = new Date();
        dateString = date.getFullYear() + "-0" + Number(date.getMonth()+1) + "-" + date.getDate();
    } else {
        dateString = date;
    }
    let dateExists = false;
    oldDate.forEach(elem => { // Checks if the date is already added
        if (elem.x == dateString) {
            dateExists = true;
            return;
        }
    });
    if (dateExists) { // If already added, do nothing
        return;
    } else { // Add weight to the graph.
        weight = Number(weight).toFixed(1);
        const value = weight;
        const obj = {
            x: dateString, y: value
        };
        oldDate.push(obj);
        const newDate = oldDate;
        chart.data.datasets[0].data = newDate;
    }
    saveChartData();
    updateWeight();
}

// // Remove weight based on date:
// function removeWeight(chart, date) {
//     const oldDate = chart.data.datasets[0].data;
//     const index = oldDate.findIndex(dateItem => {
//         return dateItem.x == date;
//     });
//     if (index == -1) {
//         console.log("Found no item to remove");
//     } else {
//         oldDate.splice(index,1);
//         chart.data.datasets[0].data = oldDate;
//         saveChartData();
//     } 
//     updateWeight();
// }

// Saves chart based on local files in browser
function saveChartData() {
    if (myChart.data.datasets[0].data.length < 1) {

    } else {
        let dataArr = myChart.data.datasets[0].data;
        const sortedDataArray = insertionSortDatesArray(dataArr)
        localStorage.setItem("DataArray", JSON.stringify(sortedDataArray));
        loadLocalFiles();
    }
}

updateButton.addEventListener("click", function() {
    const weight = weightInput.value;
    const date = dateInput.value;
    addWeight(myChart, weight, date);
});

// removeButton.addEventListener("click", function() {
//     const dataToRemove = removeInput.value;
//     removeWeight(myChart,dataToRemove);
//     removeInput.value = "";
// });

dateInput.addEventListener("keyup", function() {
    if (dateInput.value.length == 4 || dateInput.value.length == 7) {
        dateInput.value += "-";
    }
});

// removeInput.addEventListener("keyup", function() {
//     if (removeInput.value.length == 4 || removeInput.value.length == 7) {
//         removeInput.value += "-";
//     }
// });

// Upon first login, load all local files.
function loadLocalFiles() {
    const fetchedData = JSON.parse(localStorage.getItem("DataArray"));
    myChart.data.datasets[0].data = fetchedData;
    myChart.update();
}

function loadFromPastNumberDays(number) {
    const fetchedData = JSON.parse(localStorage.getItem("DataArray"));
    myChart.data.datasets[0].data = fetchXLatestData(number);
    myChart.update();
}

function updateWeight() {
    let text = document.querySelector(".displayWeight");
    let fetchedData = JSON.parse(localStorage.getItem("DataArray"));
    let latestWeight = fetchedData[fetchedData.length-1].y;
    text.innerHTML = `${latestWeight} KG`;
}

updateWeight();

function fetchXLatestData(number) { // Returns an array of objects from the past "number" days. Fetches from local storage
    let fetchedData = JSON.parse(localStorage.getItem("DataArray"));
    if (number > fetchedData.length) {
        return;
    }
    const arr = []
    for (let i = fetchedData.length - 1; i > fetchedData.length - 1 - number; i--) {
        arr.push(fetchedData[i]);
    }
    return arr;
}

function compareDates(date1, date2) { // If date1 is LESS or EQUAL than date2: return true
    const date1Split = date1.split("-");
    const date2Split = date2.split("-");
    if (date1Split[0] != date2Split[0]) {
        if (date1Split[0] > date2Split[0]) {
            return false;
        } else {
            return true;
        }
    }
    if (date1Split[1] != date2Split[1]) {
        if (date1Split[1] > date2Split[1]) {
            return false;
        } else {
            return true;
        }
    }
    if (date1Split[2] == date2Split[2]) {
        return true;
    } else {
        if (date1Split[2] <= date2Split[2]) {
            return true;
        } else {
            return false;
        }
    }
    
}

// Runtime: Linear. (due to only 1 element off at most for each sorting operation).
function insertionSortDatesArray(arr) { // Sorts an array of date/weight objects using insertion sort.
    for (let i = 1; i < arr.length; i++) {
        let currentValue = arr[i];
        let j;
        for (j = i - 1; j >= 0 && compareDates(currentValue.x, arr[j].x); j--) {
            arr[j+1] = arr[j];
        }
        arr[j+1] = currentValue;
    }
    return arr; 
}

function createDisplayPreviousElement(date, weight, change) {
    let mainWrapper = document.querySelector(".mainWrapper");

    let div = document.createElement("div");
    div.classList.add("displayPrevious");
    let innerDiv = document.createElement("div");
    innerDiv.classList.add("display");
    let first = document.createElement("h2");
    first.innerHTML = `${date}`;
    let second = document.createElement("h2");
    second.innerHTML = `${weight}`;
    let third = document.createElement("h2");
    third.innerHTML = `${change}`;
    innerDiv.appendChild(first); innerDiv.appendChild(second); innerDiv.appendChild(third);
    div.appendChild(innerDiv);
    mainWrapper.appendChild(div);
}

function addNumberPreviousElements(number) {
    let fetchedData = JSON.parse(localStorage.getItem("DataArray"));
    if (fetchedData.length >= number) {
        for (let i = fetchedData.length-1; i >= (fetchedData.length - number); i--) {
            let num = Number(fetchedData[i].y - fetchedData[i-1].y).toFixed(1);
            if (num > 0) {
                num = "+" + num;
            }
            createDisplayPreviousElement(fetchedData[i].x, fetchedData[i].y, num);
        }
    }
}

addNumberPreviousElements(5);