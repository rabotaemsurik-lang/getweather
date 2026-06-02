// Встав свій API ключ від OpenWeatherMap сюди
const API_KEY = 'f2b886715bad26acbcb329fe3f212572'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Елементи
const cityNameInput = document.getElementById('city-name-input');
const cityIdInput = document.getElementById('city-id-input');
const toggleName = document.getElementById('toggle-name');
const toggleId = document.getElementById('toggle-id');

const tempDisplay = document.getElementById('temp-display');
const windDisplay = document.getElementById('wind-display');
const humidityDisplay = document.getElementById('humidity-display');

const weatherForm = document.getElementById('weather-form');
const btnCancel = document.getElementById('btn-cancel');

function handleToggleChange() {
  if (toggleName.checked) {
    cityNameInput.disabled = false;
    cityIdInput.disabled = true;
  } else if (toggleId.checked) {
    cityNameInput.disabled = true;
    cityIdInput.disabled = false;
  }
}

toggleName.addEventListener('change', handleToggleChange);
toggleId.addEventListener('change', handleToggleChange);
handleToggleChange();
async function fetchWeather(event) {
  event.preventDefault();
  let url = '';

  if (toggleName.checked) {
    const cityName = cityNameInput.value.trim();
    if (!cityName) {
      alert('Please enter a city name');
      return;
    }
    url = `${BASE_URL}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`;
  } else {
    const cityId = cityIdInput.value.trim();
    if (!cityId) {
      alert('Please enter a city ID');
      return;
    }
    url = `${BASE_URL}?id=${cityId}&appid=${API_KEY}&units=metric`;
  }

  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`City not found (Status: ${response.status})`);
    }

    const data = await response.json();
    
    tempDisplay.textContent = `${data.main.temp.toFixed(3)} C`;
    windDisplay.textContent = `${data.wind.speed.toFixed(3)} m/s`;
    humidityDisplay.textContent = `${data.main.humidity}`;

  } catch (error) {
    alert(error.message);
    clearResults();
  }
}

function clearResults() {
  tempDisplay.textContent = 'still have no data';
  windDisplay.textContent = 'still have no data';
  humidityDisplay.textContent = 'still have no data';
}

function handleCancel() {
  cityNameInput.value = '';
  cityIdInput.value = '';
  clearResults();
}

weatherForm.addEventListener('submit', fetchWeather);
btnCancel.addEventListener('click', handleCancel);