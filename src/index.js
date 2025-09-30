import { displayWeatherInfo } from './ui/renderer.js'; 

const API_KEY = "ADEN32VU3KEAT445Q7XYVAC23" // totally visible, it's free though. 

const loader = document.getElementById("loader"); 
const form = document.getElementById("getLocationName");
let locationInput = document.getElementById("locationName");
let currentUnit = 'us'; 
const changeUnitgroupButton = document.getElementById("change-unit-group"); 
changeUnitgroupButton.addEventListener("click", () => {
  changeUnitgroupButton.textContent = (currentUnit === 'us' ? 'metric' : 'us');
  currentUnit = (currentUnit === 'us' ? 'metric' : 'us'); 
  fetchInfo(); 
}); 
form.addEventListener("submit", (e) => {
  e.preventDefault(); 
  fetchInfo(); 
});

function fetchInfo() {
  const city = locationInput.value; 
  loader.classList.remove("hidden"); 
  fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?&unitGroup=${currentUnit}&lang=id&key=${API_KEY}`)
  .then(response => {
    return response.json();
  })
  .then(response=>{ 
      displayWeatherInfo(response); 
      return response; 
  })
  .then(response => {
      console.log(response);
  })
  .catch(err => {
    console.error(err);
  })
  .finally(() => {
    loader.classList.add("hidden"); 
  });
}