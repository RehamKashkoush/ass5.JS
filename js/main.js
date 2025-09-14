const apiKey = "6a10b3528d514e97996164626251409";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherCards = document.getElementById("weatherCards");

searchBtn.addEventListener("click", () => {
  let city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  } else {
    weatherCards.innerHTML = "<p>Please enter a city name</p>";
  }
});

window.onload = () => fetchWeather("Cairo");

async function fetchWeather(city) {
  try {
    let res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`
    );
    let data = await res.json();

    if (data.error) {
      weatherCards.innerHTML = `<p>${data.error.message}</p>`;
      return;
    }

    displayWeather(data.forecast.forecastday, data.location.name);
  } catch (error) {
    weatherCards.innerHTML = `<p>Failed to fetch weather data</p>`;
  }
}

function displayWeather(days, city) {
  weatherCards.innerHTML = "";
  days.forEach((day) => {
    let date = new Date(day.date);
    let weekday = date.toLocaleDateString("en-US", { weekday: "long" });

    weatherCards.innerHTML += `
    <div class="col-md-4 mb-4">
        <div class="card text-body" style="border-radius: 35px;">
        <div class="card-body p-4">
          <div class="d-flex">
            <h6 class="flex-grow-1">${city} - ${weekday}</h6>
            <h6>${date.toLocaleDateString("en-GB")}</h6>
          </div>
          <div class="d-flex flex-column text-center mt-5 mb-4">
            <h6 class="display-4 mb-0 font-weight-bold">
              ${day.day.avgtemp_c}°C
            </h6>
            <span class="small" style="color: #868B94">${
              day.day.condition.text
            }</span>
          </div>
          <div class="d-flex align-items-center">
            <div class="flex-grow-1" style="font-size: 1rem;">
              <div>
                <i class="fas fa-wind fa-fw" style="color: #868B94;"></i>
                <span class="ms-1">${day.day.maxwind_kph} km/h</span>
              </div>
              <div>
                <i class="fas fa-tint fa-fw" style="color: #868B94;"></i>
                <span class="ms-1">${day.day.avghumidity}%</span>
              </div>
              <div>
                <i class="fas fa-sun fa-fw" style="color: #868B94;"></i>
                <span class="ms-1">${day.day.daily_chance_of_rain}% rain</span>
              </div>
            </div>
            <div>
              <img src="https:${day.day.condition.icon}" width="100px">
            </div>
          </div>
        </div>
      </div>
    </div>
      `;
  });
}
