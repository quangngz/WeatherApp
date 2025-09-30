import { Hour } from './Hour.js'; 

function createMeta(text) { 
    const el = document.createElement('div'); 
    el.className = 'meta'; 
    el.textContent = text; 
    return el; 
}
function formatDateFromEpoch(epoch) {
  try {
    return new Date(epoch * 1000).toLocaleDateString();
  } catch (e) {
    return epoch;
  }
}

export class Day {
  // Add a static property to hold the shared chart instance
  static chartInstance = null;
  
  constructor(dayInput) {
    this.dayInput = dayInput; 
    this.hourList = []; 
    let hours = dayInput.hours; 
    this.date; 
    hours.forEach(h => {
        if (!this.date) {
          this.date = formatDateFromEpoch(h.datetimeEpoch);
        }
        let newHour = new Hour(h); 
        this.hourList.push(newHour)
    });

    this.myChart = null; 
  }

  drawDayGraph() {
    const graphWrapper = document.getElementById("graph-wrapper");
    graphWrapper.className = "w-full max-w-md aspect-square bg-white rounded p-3 flex items-center justify-center"; 
    const ctx = document.getElementById("myChart").getContext("2d");
    const tempHourGraph = this.hourList.map(h => h.toChartPoint()); 
    // Destroy any existing shared chart and clear reference
    if (Day.chartInstance) {
        try {
            Day.chartInstance.destroy();
        } catch (e) {
            // ignore destroy errors
        }
        Day.chartInstance = null;
    }

    // Create new chart and save it as the shared instance
    Day.chartInstance = new Chart(ctx, {
        type: "line",
        data: {
            datasets: [{
                label: "Temperature",
                data: tempHourGraph,
                borderColor: "blue",
                fill: false
            }]
        }
    });

    // keep instance reference on the object if needed
    this.myChart = Day.chartInstance;
  }

  showDetailDayInfo() {
  // Container 1 contains all info about the selected day (date + meta)
    const container1 = document.getElementById("day-content-container1"); 
    // ensure the metadata container exists in the DOM; if not, create a minimal fallback
    if (!container1) {
      // no-op if caller uses a different metadata area
    } else {
      container1.innerHTML = ""; 
      container1.className = "flex flex-col justify-center items-center"; 
      const header = document.createElement("h2"); 
      header.textContent = this.date; 
      container1.appendChild(header); 
      container1.appendChild(createMeta(`Humidity: ${this.dayInput.humidity ?? '—'}%`));
      container1.appendChild(createMeta(`Wind: ${this.dayInput.windspeed ?? '—'} mph`));
      container1.appendChild(createMeta(`UV Index: ${this.dayInput.uvindex ?? '—'}`));
      container1.appendChild(createMeta(`Precip: ${this.dayInput.precip ?? '—'} in`));
      container1.appendChild(createMeta(`Precip Prob: ${this.dayInput.precipprob ?? '—'}%`));
      container1.appendChild(createMeta(`Cloud Cover: ${this.dayInput.cloudcover ?? '—'}%`)); 
      container1.appendChild(createMeta(`Humidity: ${this.dayInput.humidity ?? '—'}%`)); 
    }

    // draw the chart for this day (graph canvas id remains "myChart")
    this.drawDayGraph(); 
  }

  displayDayCard(dayInput) {
      const newDayCard = document.createElement("div");
      // one-line card: title at left, min/bar/max group centered/right
      newDayCard.className = "flex-shrink-0 w-64 bg-white text-slate-800 p-3 rounded-lg shadow mr-3 flex items-center justify-between";

      let min_temp = dayInput.tempmin;
      let max_temp = dayInput.tempmax;
      let temp = dayInput.temp;

      // Title (left)
      const title = document.createElement("div");
      title.textContent = this.date;
      title.className = "font-bold mr-3 text-sm";

      // Middle group: min label, bar, max label
      const midGroup = document.createElement("div");
      midGroup.className = "flex items-center flex-1 min-w-0";

      const minLabel = document.createElement("div");
      minLabel.className = "text-xs text-gray-600 mr-2";
      minLabel.textContent = `${min_temp}°`;

      const barWrapper = document.createElement("div");
      // bar takes remaining space between min/max
      barWrapper.className = "relative flex-1 h-2 bg-gradient-to-r from-blue-200 to-yellow-200 rounded-full";

      // Current temp marker (safe percentage calculation)
      const marker = document.createElement("div");
      // coerce to numbers
      const minNum = Number(min_temp);
      const maxNum = Number(max_temp);
      const tempNum = Number(temp);
      let percentage = 50;
      if (!Number.isNaN(minNum) && !Number.isNaN(maxNum) && maxNum !== minNum) {
        percentage = ((tempNum - minNum) / (maxNum - minNum)) * 100;
      }
      // clamp
      percentage = Math.max(0, Math.min(100, percentage));
      marker.style.position = "absolute";
      marker.style.top = "50%";
      marker.style.left = `${percentage}%`;
      marker.style.transform = "translate(-50%,-50%)";
      marker.style.width = "8px";
      marker.style.height = "8px";
      marker.style.background = "#f6e05e"; // yellow-300
      marker.style.borderRadius = "50%";
      marker.style.zIndex = "10";

      // Average hollow circle marker
      const avgMarker = document.createElement("div");
      // compute average temp (fallback to temp if min/max invalid)
      let avgTemp = tempNum;
      if (!Number.isNaN(minNum) && !Number.isNaN(maxNum)) {
        avgTemp = (minNum + maxNum) / 2;
      }
      let avgPerc = 50;
      if (!Number.isNaN(minNum) && !Number.isNaN(maxNum) && maxNum !== minNum) {
        avgPerc = ((avgTemp - minNum) / (maxNum - minNum)) * 100;
      }
      avgPerc = Math.max(0, Math.min(100, avgPerc));
      avgMarker.style.position = "absolute";
      avgMarker.style.top = "50%";
      avgMarker.style.left = `${avgPerc}%`;
      avgMarker.style.transform = "translate(-50%,-50%)";
      avgMarker.style.width = "12px";
      avgMarker.style.height = "12px";
      avgMarker.style.border = "2px solid rgba(59,130,246,0.9)"; // blue-500
      avgMarker.style.borderRadius = "50%";
      avgMarker.style.background = "transparent";
      avgMarker.style.zIndex = "15";

      const maxLabel = document.createElement("div");
      maxLabel.className = "text-xs text-gray-600 ml-2";
      maxLabel.textContent = `${max_temp}°`;

      // assemble mid group
      barWrapper.appendChild(marker);
      barWrapper.appendChild(avgMarker);
      midGroup.appendChild(minLabel);
      midGroup.appendChild(barWrapper);
      midGroup.appendChild(maxLabel);

      // append: title left, midGroup center/right
      newDayCard.appendChild(title);
      newDayCard.appendChild(midGroup);

      newDayCard.addEventListener("click", () => this.showDetailDayInfo(dayInput))
      return newDayCard;
  }
}

