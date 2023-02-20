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
        chart.update();
    }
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
        chart.update();
    } 
}