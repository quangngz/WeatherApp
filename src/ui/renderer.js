

function formatTimeFromEpoch(epoch) {
  try {
    return new Date(epoch * 1000).toLocaleString();
  } catch (e) {
    return epoch;
  }
}


function createHourlyList(hours) {
    let hourlyList = []; 
    hours.forEach(h => {
        let time = formatTimeFromEpoch(h.datetimeEpoch); 
        let temp = h.temp;
        let newPoint = {x: time, y: temp}
        hourlyList.push(newPoint); 
    });
    return hourlyList; 
}
let myChart = null; 
function drawDayDraph(dataset, idx) {
    const ctx = document.getElementById("myChart").getContext("2d");

    // Destroy chart and redraw
    if (myChart) {
        myChart.destroy();
        myChart = null;
    }

    myChart = new Chart(ctx, {
        type: "line",
        data: {
            datasets: [{
                label: "Temperature",
                data: dataset[idx],
                borderColor: "blue",
                fill: false
            }]
        }
    });
}

function displayDayCard(day, idx) {
    const newDayCard = document.createElement("div");
    newDayCard.className = "flex-shrink-0 w-44 bg-white text-slate-800 p-4 rounded-lg shadow mr-3 flex flex-col";

    let min_temp = day.tempmin;
    let max_temp = day.tempmax;
    let temp = day.temp;

    // Title
    const title = document.createElement("div");
    title.textContent = idx === 0 ? "Today" : "Day " + idx;
    title.className = "font-bold mb-2";

    // Temperature bar wrapper
    const barWrapper = document.createElement("div");
    barWrapper.className = "relative h-2 bg-gray-600 rounded-full";

    // Full range bar (already styled via bg-gray-600)

    // Current temp marker
    const marker = document.createElement("div");
    const percentage = ((temp - min_temp) / (max_temp - min_temp)) * 100; // map to %
    marker.className = "absolute top-0 h-2 bg-yellow-300 rounded-full";
    marker.style.left = `${percentage}%`;
    marker.style.transform = "translateX(-50%)";
    marker.style.width = "6px"; // small dot/line

    // Min/Max labels
    const labels = document.createElement("div");
    labels.className = "flex justify-between text-xs mt-2 text-gray-600";
    labels.innerHTML = `<span>${min_temp}°</span><span>${max_temp}°</span>`;

    barWrapper.appendChild(marker);
    newDayCard.appendChild(title);
    newDayCard.appendChild(barWrapper);
    newDayCard.appendChild(labels);

    return newDayCard;
}

export function displayWeatherInfo(response) {
    const container = document.getElementById("container"); 
    let address = response.address;
    let addressDiv = document.createElement("h3"); 
    addressDiv.textContent = address; 
    container.appendChild(addressDiv); 

    const horizontalSlider = document.createElement("div"); 
    horizontalSlider.className = "w-full overflow-x-auto";

    let days = response.days; 
    let daysDiv = document.createElement("div");
    daysDiv.className = "flex gap-3 p-2 flex-nowrap items-stretch";

    let dataset = [];
    days.forEach((day, index) => {
        let hours = day.hours; 
        dataset.push(createHourlyList(hours));  
        let newDayCard = displayDayCard(day, index);
        newDayCard.addEventListener("click", () => drawDayDraph(dataset, index)); 
        daysDiv.appendChild(newDayCard); 
    });

    horizontalSlider.appendChild(daysDiv);
    container.appendChild(horizontalSlider);

}