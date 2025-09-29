function createHourlyList(hours, dataset) {
  hours.forEach(h => {
    time = formatTimeFromEpoch(h.datetimeEpoch); 
    temp = h.temp;
    let newPoint = {x: time, y: temp}
    dataset.push(newPoint); 
  });
}


export function displayWeatherInfo(response) {
    let address = response.address;
    let addressDiv = document.createElement("span"); 
    addressDiv.textContent = address; 
    container.appendChild(addressDiv); 

    let days = response.days; 
    let daysDiv = document.createElement("div");

    let dataset = []
    days.forEach((day, index) => {
        let dayDiv = document.createElement("div"); 
        let temp = day.temp; 
        let hours = day.hours; 
        createHourlyList(hours, dataset)
        let min_temp = day.tempmin; 
        let max_temp = day.tempmax; 
        dayDiv.textContent = `DAY ${index} temp: ${temp}, min_temp: ${min_temp}, max_temp: ${max_temp}`
        daysDiv.appendChild(dayDiv); 
    });

    container.appendChild(daysDiv)
    const ctx = document.getElementById("myChart").getContext("2d");

    const myChart = new Chart(ctx, {
        type: "line",
        data: {
            datasets: [{
                label: "Temperature",
                data: dataset,
                borderColor: "blue",
                fill: false
            }]
        }
    });
}