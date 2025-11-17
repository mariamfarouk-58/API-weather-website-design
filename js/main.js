const API_KEY = "04ce4e19a06c10e5b3b892e77b2ce5d3";

function getWeatherByCity() {
    const city = document.getElementById("cityInput").value;
    if (!city) return;

    fetchWeather(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
}

async function fetchWeather(url) {
    const response = await fetch(url);
    const data = await response.json();

    const daysData = {};
    data.list.forEach(item => {
        const date = item.dt_txt.split(" ")[0];
        if (!daysData[date] && item.dt_txt.includes("12:00:00")) {
            daysData[date] = item;
        }
    });

    const days = Object.values(daysData).slice(0, 3);
    displayWeather(days);
}

function displayWeather(days) {
    const row = document.getElementById("weatherRow");
    row.innerHTML = "";

    days.forEach((day, i) => {
        const temp = Math.round(day.main.temp);
        const minTemp = Math.round(day.main.temp_min);
        const icon = day.weather[0].icon;
        const desc = day.weather[0].description;

        const date = new Date(day.dt_txt);
        const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
        const dayNum = date.getDate();
        const month = date.toLocaleDateString("en-US", { month: "long" });

        const html = `
            <div class="col-12 col-md-4">
                <div class="weather-card">
                    <div class="d-flex justify-content-between">
                        <small>${weekday}</small>
                        <small>${dayNum} ${month}</small>
                    </div>

                    <h1 class="fw-bold mt-3">${i === 0 ? temp + "°C" : `<span class='fs-3'>${temp}°C</span>`}</h1>

                    ${
                        i === 0
                            ? `<img src="https://openweathermap.org/img/wn/${icon}@2x.png" class="icon-large mt-3">
                               <p class="mt-2 text-capitalize">${desc}</p>`
                            : `<img src="https://openweathermap.org/img/wn/${icon}.png" class="mt-3">
                               <p class="mt-2 text-capitalize">${desc}</p>`
                    }
                </div>
            </div>
        `;

        row.innerHTML += html;
    });
}

/* AUTO LOCATION */
window.onload = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            fetchWeather(
                `https://api.openweathermap.org/data/2.5/forecast?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&appid=${API_KEY}&units=metric`
            );
        });
    }
};
