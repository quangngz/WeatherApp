const weatherTypes = new Map([
  ['type_1',  { desc: 'Blowing Or Drifting Snow', emoji: '🌨️' }],
  ['type_2',  { desc: 'Drizzle', emoji: '🌦️' }],
  ['type_3',  { desc: 'Heavy Drizzle', emoji: '🌧️' }],
  ['type_4',  { desc: 'Light Drizzle', emoji: '🌦️' }],
  ['type_5',  { desc: 'Heavy Drizzle/Rain', emoji: '🌧️' }],
  ['type_6',  { desc: 'Light Drizzle/Rain', emoji: '🌦️' }],
  ['type_7',  { desc: 'Dust storm', emoji: '🌪️' }],
  ['type_8',  { desc: 'Fog', emoji: '🌫️' }],
  ['type_9',  { desc: 'Freezing Drizzle/Freezing Rain', emoji: '🌧️❄️' }],
  ['type_10', { desc: 'Heavy Freezing Drizzle/Freezing Rain', emoji: '🌧️❄️' }],
  ['type_11', { desc: 'Light Freezing Drizzle/Freezing Rain', emoji: '🌦️❄️' }],
  ['type_12', { desc: 'Freezing Fog', emoji: '🌫️❄️' }],
  ['type_13', { desc: 'Heavy Freezing Rain', emoji: '🌧️❄️' }],
  ['type_14', { desc: 'Light Freezing Rain', emoji: '🌦️❄️' }],
  ['type_15', { desc: 'Funnel Cloud/Tornado', emoji: '🌪️' }],
  ['type_16', { desc: 'Hail Showers', emoji: '🌨️' }],
  ['type_17', { desc: 'Ice', emoji: '🧊' }],
  ['type_18', { desc: 'Lightning Without Thunder', emoji: '🌩️' }],
  ['type_19', { desc: 'Mist', emoji: '🌫️' }],
  ['type_20', { desc: 'Precipitation In Vicinity', emoji: '🌦️' }],
  ['type_21', { desc: 'Rain', emoji: '🌧️' }],
  ['type_22', { desc: 'Heavy Rain And Snow', emoji: '🌧️❄️' }],
  ['type_23', { desc: 'Light Rain And Snow', emoji: '🌦️❄️' }],
  ['type_24', { desc: 'Rain Showers', emoji: '🌦️' }],
  ['type_25', { desc: 'Heavy Rain', emoji: '🌧️' }],
  ['type_26', { desc: 'Light Rain', emoji: '🌦️' }],
  ['type_27', { desc: 'Sky Coverage Decreasing', emoji: '🌤️' }],
  ['type_28', { desc: 'Sky Coverage Increasing', emoji: '🌥️' }],
  ['type_29', { desc: 'Sky Unchanged', emoji: '☁️' }],
  ['type_30', { desc: 'Smoke Or Haze', emoji: '🌫️' }],
  ['type_31', { desc: 'Snow', emoji: '❄️' }],
  ['type_32', { desc: 'Snow And Rain Showers', emoji: '🌨️🌧️' }],
  ['type_33', { desc: 'Snow Showers', emoji: '🌨️' }],
  ['type_34', { desc: 'Heavy Snow', emoji: '❄️🌨️' }],
  ['type_35', { desc: 'Light Snow', emoji: '🌨️' }],
  ['type_36', { desc: 'Squalls', emoji: '💨' }],
  ['type_37', { desc: 'Thunderstorm', emoji: '⛈️' }],
  ['type_38', { desc: 'Thunderstorm Without Precipitation', emoji: '🌩️' }],
  ['type_39', { desc: 'Diamond Dust', emoji: '✨❄️' }],
  ['type_40', { desc: 'Hail', emoji: '🌨️' }],
  ['type_41', { desc: 'Overcast', emoji: '☁️' }],
  ['type_42', { desc: 'Partially cloudy', emoji: '🌤️' }],
  ['type_43', { desc: 'Clear', emoji: '☀️' }],
]);


// small helpers to avoid cross-file dependencies
function formatDateFromEpoch(epoch) {
  try { return new Date(epoch * 1000).toLocaleDateString(); } catch (e) { return null; }
}
function formatHourFromEpoch(epoch) {
  try { return new Date(epoch * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch (e) { return null; }
}

export class Hour {
    constructor(h = {}) {
        // map commented fields to instance properties with safe defaults
        this.datetime = h.datetime ?? null;                   // "00:00:00"
        this.datetimeEpoch = h.datetimeEpoch ?? null;         // 1760068800
        this.temp = h.temp ?? null;                           // 54.2
        this.dew = h.dew ?? null;
        this.feelslike = h.feelslike ?? null;
        this.humidity = h.humidity ?? null;
        this.icon = h.icon ?? null;                           // "cloudy"
        this.precip = h.precip ?? null;
        this.precipprob = h.precipprob ?? null;
        this.preciptype = h.preciptype ?? null;
        this.pressure = h.pressure ?? null;
        this.severerisk = h.severerisk ?? null;
        this.snow = h.snow ?? null;
        this.snowdepth = h.snowdepth ?? null;
        this.solarenergy = h.solarenergy ?? null;
        this.solarradiation = h.solarradiation ?? null;
        this.source = h.source ?? null;
        this.stations = h.stations ?? null;
        this.uvindex = h.uvindex ?? null;
        this.visibility = h.visibility ?? null;
        this.winddir = h.winddir ?? null;
        this.windgust = h.windgust ?? null;
        this.windspeed = h.windspeed ?? null;
        this.conditions = h.conditions ?? null;
        // computed / convenience fields
        this.date = this.datetimeEpoch ? formatDateFromEpoch(this.datetimeEpoch) : null;
        this.hour = this.datetimeEpoch ? formatHourFromEpoch(this.datetimeEpoch) : this.datetime;
    }

    // return description based on conditions map or fallback
    getDescription() {
        if (this.conditions && weatherTypes.has(this.conditions)) {
            return weatherTypes.get(this.conditions).desc;
        }
        return this.icon ?? 'Unknown';
    }

    // return emoji based on conditions map or icon fallback
    getEmoji() {
        if (this.conditions && weatherTypes.has(this.conditions)) {
            return weatherTypes.get(this.conditions).emoji;
        }
        // fallback icons -> basic mapping
        const iconMap = {
          cloudy: '☁️',
          rain: '🌧️',
          snow: '❄️',
          clear: '☀️',
          fog: '🌫️',
          thunderstorm: '⛈️',
          drizzle: '🌦️',
        };
        return (this.icon && iconMap[this.icon]) ? iconMap[this.icon] : '🌈';
    }

    // produce a Chart.js-friendly point { x: label, y: temp }
    toChartPoint() {
        const label = this.hour ?? (this.datetime ?? '');
        return { x: label, y: this.temp };
    }

    createHourDiv() {
        // build a small flex-col hour element: time, icon, temp, optional precip %
        const wrapper = document.createElement('div');
        wrapper.className = 'flex flex-col items-center text-sm p-2';

        // time
        const timeEl = document.createElement('div');
        timeEl.className = 'text-xs text-gray-600';
        timeEl.textContent = this.hour ?? '';

        let emoji = this.getEmoji();

        const iconEl = document.createElement('div');
        iconEl.className = 'text-2xl leading-none';
        iconEl.textContent = emoji;

        // temperature
        const tempEl = document.createElement('div');
        tempEl.className = 'font-semibold';
        tempEl.textContent = (this.temp !== null && this.temp !== undefined) ? `${this.temp}°` : '—';

        wrapper.appendChild(timeEl);
        wrapper.appendChild(iconEl);
        wrapper.appendChild(tempEl);

        // precip probability (show if > 10%)
        if (this.precipprob !== null && this.precipprob !== undefined && Number(this.precipprob) > 10) {
            const precipEl = document.createElement('div');
            precipEl.className = 'text-xs text-blue-500 mt-1';
            precipEl.textContent = `${this.precipprob}%`;
            wrapper.appendChild(precipEl);
        }

        return wrapper;
    }
}