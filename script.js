const apiKey = "7cbda01cb6eb5ab9c728907ad9b3a0e8";

// paste your key here

function showLoading(show) {
    document.getElementById("loading").style.display = show ? "block" : "none";
}

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    if (!city) return alert("Enter city");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

function getLocationWeather() {
    navigator.geolocation.getCurrentPosition((pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
        fetchWeather(url);
    });
}

async function fetchWeather(url) {
    showLoading(true);

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            throw new Error(data.message);
        }

        updateUI(data);
    } catch (err) {
        document.getElementById("result").innerHTML = "❌ " + err.message;
    }

    showLoading(false);
}

function updateUI(data) {
    const icon = data.weather[0].icon;

    document.getElementById("result").innerHTML = `
        <h2>${data.name}</h2>
        <img class="icon" src="https://openweathermap.org/img/wn/${icon}@2x.png">
        <div class="temp">${Math.round(data.main.temp)}°C</div>
        <p>${data.weather[0].main}</p>
        <p>💧 ${data.main.humidity}%</p>
    `;

    changeBackground(data.weather[0].main, icon);
}

function changeBackground(condition, icon) {
    const body = document.body;

    const isNight = icon.includes("n");

    if (isNight) {
        body.style.background = "linear-gradient(135deg, #141e30, #243b55)";
        return;
    }

    if (condition.includes("Clear")) {
        body.style.background = "linear-gradient(135deg, #f7971e, #ffd200)";
    } 
    else if (condition.includes("Cloud")) {
        body.style.background = "linear-gradient(135deg, #757f9a, #d7dde8)";
    } 
    else if (condition.includes("Rain")) {
        body.style.background = "linear-gradient(135deg, #314755, #26a0da)";
    } 
    else if (condition.includes("Thunder")) {
        body.style.background = "linear-gradient(135deg, #232526, #414345)";
    } 
    else {
        body.style.background = "linear-gradient(135deg, #1f1c2c, #928dab)";
    }
}