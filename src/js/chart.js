let proteinSelector = document.querySelector(".protein");
let carbsSelector = document.querySelector(".carbs");
let fatSelector = document.querySelector(".fat");


let chart;
export function generateChart() {
    console.log();
    let data1 = proteinSelector.innerHTML.split("P")[0]*4;
    let data2 = carbsSelector.innerHTML.split("C")[0]*4;
    let data3 = fatSelector.innerHTML.split("F")[0]*9;
    console.log("Calories from chart: " + data1 + " " + data2 + " " + data3);
    let chartData = [data1, data2, data3];
    chart = new Chart(document.getElementById('pie-chart'), {
        type: 'pie',
        data: {
          labels: ["Protein", "Carbs", "Fat"],
          datasets: [{
            backgroundColor: ["rgb(151 111 232)", "rgb(252 181 37)",
              "rgb(81 192 188)"
            ],
            data: chartData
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
                    color: ["black"],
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
}

export function updateChart() {
    stopChart();
    startChart();
}

export function stopChart() {
    chart.destroy();
}

export function startChart() {
    generateChart();
}