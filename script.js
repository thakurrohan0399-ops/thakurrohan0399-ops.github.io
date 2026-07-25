function searchWeather() {

    let city = document.getElementById("cityInput").value;

    if (city.trim() === "") {
        alert("Please enter a city name");
        return;
    }

    document.getElementById("cityName").innerText = city;

    // Demo weather data
    let weatherData = {
        temperature: Math.floor(Math.random() * 10) + 25,
        humidity: Math.floor(Math.random() * 30) + 50,
        wind: Math.floor(Math.random() * 15) + 5,
        feelsLike: Math.floor(Math.random() * 10) + 28
    };

    document.getElementById("temperature").innerText =
        weatherData.temperature + "°C";

    document.getElementById("humidity").innerText =
        weatherData.humidity + "%";

    document.getElementById("wind").innerText =
        weatherData.wind + " km/h";

    document.getElementById("feelsLike").innerText =
        weatherData.feelsLike + "°C";

    document.getElementById("condition").innerText = "Partly Cloudy";

    document.getElementById("weatherIcon").innerText = "⛅";
}
