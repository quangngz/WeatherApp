import { displayWeatherInfo } from './ui/renderer.js'; 

const API_KEY = "ADEN32VU3KEAT445Q7XYVAC23" // totally visible, it's free though. 

const form = document.getElementById("getLocationName");
let locationInput = document.getElementById("locationName");
form.addEventListener("submit", (e) => {
  e.preventDefault(); 
  const city = locationInput.value; 
  fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${API_KEY}`)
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
  });
})





