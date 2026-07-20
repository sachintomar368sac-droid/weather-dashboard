const apiKey ="86cd54f9b8acf25384c1ae77a4f15ab7";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const weather = document.getElementById("weather");

async function getWeather(city) {

    weather.innerHTML = "<p>Loading...</p>";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message);
        }

        const data = await response.json();

        weather.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>

            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <p><strong>Temperature:</strong> ${data.main.temp} °C</p>

            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>

            <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>

            <p><strong>Weather:</strong> ${data.weather[0].description}</p>
        `;

    } catch (error) {

        weather.innerHTML = `<p style="color:red;">${error.message}</p>`;

    }

}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    getWeather(city);

});

cityInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        searchBtn.click();

    }

});