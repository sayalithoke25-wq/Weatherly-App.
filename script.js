const apiKey = "59efa95a73d791246741e5547c239dfc";

// 🌍 Get Current Weather
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Enter a city!");
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.cod !== 200) {
    document.getElementById("weatherResult").innerHTML = "<p>City not found!</p>";
    return;
  }

  document.getElementById("weatherResult").innerHTML = `
    <h3>${data.name}, ${data.sys.country}</h3>
    <p>🌡 Temp: ${data.main.temp}°C</p>
    <p>☁️ Weather: ${data.weather[0].description}</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>🌬 Wind: ${data.wind.speed} m/s</p>
  `;
}

// 📍 Weather by Location
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
      const res = await fetch(url);
      const data = await res.json();
      document.getElementById("weatherResult").innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡 Temp: ${data.main.temp}°C</p>
        <p>☁️ Weather: ${data.weather[0].description}</p>
      `;
    });
  } else {
    alert("Geolocation not supported.");
  }
}

// 🎤 Voice Search
function startVoiceSearch() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = (event) => {
    document.getElementById("cityInput").value = event.results[0][0].transcript;
    getWeather();
  };
}

// 📊 5-Day Forecast
async function getForecast() {
  const city = document.getElementById("forecastCity").value;
  if (!city) return alert("Enter a city!");
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.cod !== "200") {
    document.getElementById("forecastResult").innerHTML = "<p>City not found!</p>";
    return;
  }

  let forecastHTML = "";
  let labels = [], temps = [];

  for (let i = 0; i < data.list.length; i += 8) {
    const day = data.list[i];
    const date = new Date(day.dt_txt).toDateString();
    forecastHTML += `
      <div class="card">
        <h3>${date}</h3>
        <p>🌡 Temp: ${day.main.temp}°C</p>
        <p>☁️ ${day.weather[0].description}</p>
      </div>
    `;
    labels.push(date);
    temps.push(day.main.temp);
  }

  document.getElementById("forecastResult").innerHTML = forecastHTML;

  // Chart
  new Chart(document.getElementById("forecastChart"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Temp °C",
        data: temps,
        borderColor: "#ff6a00",
        backgroundColor: "rgba(255,106,0,0.3)",
        fill: true,
        tension: 0.3
      }]
    }
  });
}
