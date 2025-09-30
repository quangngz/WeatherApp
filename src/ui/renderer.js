import { Day } from './Day.js';


export function displayWeatherInfo(response) {
    // location header (centered h1 with current temp + description)
    const headerContainer = document.getElementById("location-header");
    headerContainer.innerHTML = "";

    const address = response.address ?? '';
    const todayInput = response.days?.[0] ?? null;

    const titleEl = document.createElement('div');
    titleEl.className = 'text-center';
    const h1 = document.createElement('h1');
    h1.className = 'text-2xl font-bold';
    const tempText = todayInput?.temp ? ` — ${todayInput.temp}°` : '';
    const descText = todayInput?.icon ? ` · ${todayInput.icon}` : '';
    h1.textContent = `${address}${tempText}${descText}`;
    titleEl.appendChild(h1);
    headerContainer.appendChild(titleEl);

    // hours container (horizontal scroll)
    const hoursContainer = document.getElementById("hours-container");
    hoursContainer.innerHTML = "";
    hoursContainer.className = "w-full overflow-x-auto p-2";
    const hoursRow = document.createElement('div');
    hoursRow.className = "flex gap-2 items-start";
    hoursContainer.appendChild(hoursRow);

    // days list (left column)
    const daysList = document.getElementById("days-list");
    daysList.innerHTML = "";
    daysList.className = " bg-white rounded shadow p-3 overflow-y-auto";

    // create Day instances
    const dayObjects = (response.days ?? []).map(d => new Day(d));

    // helper to render hours row for a selected Day
    function renderHoursForDay(dayObj) {
      hoursRow.innerHTML = "";
      dayObj.hourList.forEach(hour => {
        const hourEl = hour.createHourDiv();
        hoursRow.appendChild(hourEl);
      });
    }

    // populate left days list and wire click handlers
    dayObjects.forEach((dayObj, idx) => {
      const card = dayObj.displayDayCard(dayObj.dayInput);
      card.classList.add('cursor-pointer');
      card.addEventListener('click', () => {
        // update header to reflect selected day
        const selTemp = dayObj.dayInput?.temp ?? '';
        const selIcon = dayObj.dayInput?.icon ?? '';
        h1.textContent = `${address} — ${selTemp}° ${selIcon}`;
        // render hours and metadata + chart
        renderHoursForDay(dayObj);
        dayObj.showDetailDayInfo();
      });
      daysList.appendChild(card);
    });

    // Default: select day 0 if present
    if (dayObjects.length > 0) {
      const first = dayObjects[0];
      // initial header already uses day0, ensure hours and chart shown
      renderHoursForDay(first);
      first.showDetailDayInfo();
    }
}