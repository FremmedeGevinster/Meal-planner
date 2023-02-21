const weightInput = document.getElementById("weightInput");
const dateInput = document.getElementById("dateInput");
const updateButton = document.getElementById("updateButton");

const ctx = document.getElementById("myChart");

// SETUP:
const labels = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"];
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

function addWeight(chart, weight, date=0) {
    const oldDate = chart.data.datasets[0].data;
    if (date == 0) {
        date = new Date();
        dateString = date.getFullYear() + "-0" + Number(date.getMonth()+1) + "-" + date.getDate();
    } else {
        dateString = date;
    }
    let dateExists = false;
    oldDate.forEach(elem => {
        if (elem.x == dateString) {
            dateExists = true;
            return;
        }
    });
    if (dateExists) {
        return;
    } else {
        const value = weight;
        const obj = {
            x: dateString, y: value
        };
        oldDate.push(obj);
        const newDate = oldDate;
        chart.data.datasets[0].data = newDate;
    }
    saveChartData();
}

function removeWeight(chart, date) {
    const oldDate = chart.data.datasets[0].data;
    console.log(oldDate);
    const index = oldDate.findIndex(dateItem => {
        return dateItem.x == date;
    });
    if (index == -1) {
        
    } else {
        oldDate.splice(index,1);
        chart.data.datasets[0].data = oldDate;
        saveChartData();
    } 
}

function saveChartData() {
    if (myChart.data.datasets[0].data.length < 1) {

    } else {
        console.log("SAVING");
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

function loadLocalFiles() {
    const fetchedData = JSON.parse(localStorage.getItem("DataArray"));
    myChart.data.datasets[0].data = fetchedData;
    myChart.update();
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

function insertionSortDatesArray(arr) { // Sorts an array of date/weight object using insertion sort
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

const obj = [
    {
        "x": "2023-02-21",
        "y": "59"
    },
    {
        "x": "2023-02-22",
        "y": "59.3"
    },
    {
        "x": "2023-02-01",
        "y": "58"
    },
    {
        "x": "2023-02-25",
        "y": "60"
    },
];
//const result = insertionSortDatesArray(obj);
//console.log(result);