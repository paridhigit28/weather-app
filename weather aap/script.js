async function getWeather() {
  const apiKey = "5f50eeb700e55ca342a57a200879f241"; // <-- Replace with your OpenWeatherMap API Key
  const city = document.getElementById("cityInput").value;

  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    if (data.cod === "404") {
      alert("City not found!");
      return;
    }

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText = `Temperature: ${data.main.temp} °C`;
    document.getElementById("condition").innerText = `Condition: ${data.weather[0].description}`;
    document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
  } catch (error) {
    alert("Error fetching weather data.");
    console.error(error);
  }
}
