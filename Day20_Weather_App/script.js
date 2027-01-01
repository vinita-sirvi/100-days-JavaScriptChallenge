
let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");
let weatherContainer = document.getElementById("weatherContainer");

// Search button click event
searchBtn.addEventListener("click", function () {

    // Step 1: Get city name
    let city = cityInput.value;

    // Step 2: Validate input
    if (city.trim() === "") {
        weatherContainer.textContent = "Please enter a city name.";
        return;
    }

    // Step 3: Show loading message
    weatherContainer.textContent = "Loading weather data...";

    // Step 4: Encode city name and create Geocoding API URL
    let encodedCity = encodeURIComponent(city.trim());

    let geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedCity}&count=1&language=en&format=json`;

    // Step 5: Fetch city coordinates
    fetch(geoUrl)

        .then(function (response) {

            if (!response.ok) {
                throw new Error("Unable to find city.");
            }
            return response.json();
        })

        .then(function (data) {

            console.log("Geocoding Data:", data);

            // Step 6: Check whether city exists
            if (!data.results || data.results.length === 0) {
                 throw new Error("City not found. Please try another city.");
            }

            // Step 7: Get latitude and longitude
            let latitude = data.results[0].latitude;
            let longitude = data.results[0].longitude;

            console.log("Latitude:", latitude);
            console.log("Longitude:", longitude);

            // Step 8: Create Weather API URL
            let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`;

            // Step 9: Fetch weather data
            return fetch(weatherUrl);

        })

        // Step 10: Convert weather response into JSON
        .then(function (weatherResponse) {

            if (!weatherResponse.ok) {
                throw new Error("Unable to fetch weather data.");
            }

            return weatherResponse.json();
        })

        // Step 11: Receive parsed weather data
        .then(function (weatherData) {

            if (!weatherData) {
                return;
            }
            let temperature = weatherData.current.temperature_2m;

            let humidity = weatherData.current.relative_humidity_2m;

            let feelsLike = weatherData.current.apparent_temperature;

            let windSpeed = weatherData.current.wind_speed_10m;

            console.log("Temperature:", temperature);
            console.log("Humidity:", humidity);
            console.log("Feels Like:", feelsLike);
            console.log("Wind Speed:", windSpeed);

            weatherContainer.innerHTML = `
                <h2>Weather Information</h2>

                <p>Temperature: ${temperature} °C</p>

                <p>Humidity: ${humidity}%</p>

                <p>Feels Like: ${feelsLike} °C</p>

                <p>Wind Speed: ${windSpeed} km/h</p>
            `;

            console.log("Weather Data:", weatherData);

        })

        // Step 12: Handle errors
        .catch(function (error) {

            console.log("Error:", error);

            weatherContainer.textContent = error.message;

        });

});
