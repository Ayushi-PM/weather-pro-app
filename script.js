// ===============================
// 🔑 Your WeatherAPI Key
// ===============================
let isCelsius = true;
let lastWeatherData = null;
const apiKey = "c4c927f00987436781951208262802";


// =======================================
// 🌍 Main function that calls the API
// =======================================
async function fetchWeather(query) {

    // Show loading text while fetching data
    showLoading(true);

    try {
        // Calling WeatherAPI forecast endpoint
        const response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${query}&days=7&aqi=no`
        );

        // Convert API response to JSON format
        const data = await response.json();

        // If API returns error (invalid city)
        if (data.error) {
            showError("Location not found");
            return;
        }

        // If everything is fine → display data
        displayWeather(data);

    } catch (err) {
        // If internet/API fails
        showError("Something went wrong");
    }
}


// =======================================
// 🔎 When user types city manually
// =======================================
function getWeatherByCity() {

    // Get value from input box
    const city = document.getElementById("locationInput").value.trim();

    // If empty input → show error
    if (!city) return showError("Enter a city name");

    // Call main fetch function
    fetchWeather(city);
}


// =======================================
// 📍 Auto-detect user's location
// =======================================
function getWeatherByLocation() {

    // Check if browser supports geolocation
    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            // If permission allowed
            position => {

                // Extract latitude & longitude
                const coords = `${position.coords.latitude},${position.coords.longitude}`;

                // Call API using coordinates
                fetchWeather(coords);
            },

            // If permission denied
            () => showError("Location permission denied")
        );

    } else {
        showError("Geolocation not supported");
    }
}

// Change background based on weather condition
const conditionText = data.current.condition.text.toLowerCase();

if (conditionText.includes("sunny")) {
    document.body.style.background = 
        "linear-gradient(135deg, #f6d365, #fda085)";
} 
else if (conditionText.includes("rain")) {
    document.body.style.background = 
        "linear-gradient(135deg, #4facfe, #00f2fe)";
} 
else if (conditionText.includes("cloud")) {
    document.body.style.background = 
        "linear-gradient(135deg, #bdc3c7, #2c3e50)";
} 
else {
    document.body.style.background = 
        "linear-gradient(135deg, #667eea, #764ba2)";
}




// =======================================
// 🖥 Display data on UI
// =======================================
function displayWeather(data) {
    lastWeatherData = data;
    // Hide loading text
    showLoading(false);

    // Hide previous errors
    hideError();

    // ===============================
    // 🌤 Current Weather Section
    // ===============================

    // Show city name + country
    document.getElementById("cityName").innerText =
        `${data.location.name}, ${data.location.country}`;

    // Show temperature in Celsius
    document.getElementById("temperature").innerText =
        `${data.current.temp_c}°C`;

    // Show weather condition text
    document.getElementById("condition").innerText =
        data.current.condition.text;

    // Show weather icon
    document.getElementById("weatherIcon").src =
        `https:${data.current.condition.icon}`;

    // Make current weather section visible
    document.getElementById("currentWeather")
        .classList.remove("hidden");


    // ===============================
    // 📅 7-Day Forecast Section
    // ===============================

    const forecastDiv = document.getElementById("forecast");

    // Clear old forecast data before adding new
    forecastDiv.innerHTML = "";

    // Loop through 7 days data from API
    data.forecast.forecastday.forEach(day => {

        // Create card HTML for each day
        const card = `
            <div class="forecast-card">
                <p><strong>${day.date}</strong></p>
                <img src="https:${day.day.condition.icon}" width="40">
                <p>${day.day.avgtemp_c}°C</p>
                <p>${day.day.condition.text}</p>
            </div>
        `;

        // Add card to forecast section
        forecastDiv.innerHTML += card;
    });

    // Make forecast visible
    forecastDiv.classList.remove("hidden");
}


// =======================================
// ⏳ Show / Hide Loading
// =======================================
function showLoading(state) {

    // If state = true → show loading
    // If state = false → hide loading
    document.getElementById("loading")
        .classList.toggle("hidden", !state);
}


// =======================================
// ❌ Show Error Message
// =======================================
function showError(message) {

    showLoading(false);

    const error = document.getElementById("errorMessage");

    error.innerText = message;

    error.classList.remove("hidden");
}


// =======================================
// 🙈 Hide Error Message
// =======================================
function hideError() {

    document.getElementById("errorMessage")
        .classList.add("hidden");
}
function toggleUnit() {
    isCelsius = !isCelsius;
    updateTemperature();
}

function updateTemperature() {

    if (!lastWeatherData) return;

    const tempElement = document.getElementById("temperature");

    if (isCelsius) {
        tempElement.innerText =
            `${lastWeatherData.current.temp_c}°C`;
    } else {
        tempElement.innerText =
            `${lastWeatherData.current.temp_f}°F`;
    }
}