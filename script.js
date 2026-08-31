const API = "239cc8614c088c2a6895052f5b9df56f";

const dayEl = document.querySelector(".default_day");
const dateEl = document.querySelector(".default_date");
const btnEl = document.querySelector(".btn_search");
const inputEl = document.querySelector(".input_field");

const iconsContainer = document.querySelector(".icons");
const dayInfoEl = document.querySelector(".day_info");
const listContentEl = document.querySelector(".list_content ul");

// Deutsche Wochentage
const days = [
    "Sonntag",
    "Montag",
    "Dienstag",
    "Mittwoch",
    "Donnerstag",
    "Freitag",
    "Samstag"
];

// Deutsche Abkürzungen
const shortDays = {
    Sonntag: "So",
    Montag: "Mo",
    Dienstag: "Di",
    Mittwoch: "Mi",
    Donnerstag: "Do",
    Freitag: "Fr",
    Samstag: "Sa"
};

// Wetterbeschreibungen
const weatherTranslations = {
    "clear sky": "Klarer Himmel",
    "few clouds": "Wenige Wolken",
    "scattered clouds": "Aufgelockerte Bewölkung",
    "broken clouds": "Stark bewölkt",
    "overcast clouds": "Bedeckte Wolken",
    "shower rain": "Regenschauer",
    "light rain": "Leichter Regen",
    "moderate rain": "Mäßiger Regen",
    "heavy intensity rain": "Starker Regen",
    "very heavy rain": "Sehr starker Regen",
    "extreme rain": "Extrem starker Regen",
    "freezing rain": "Gefrierender Regen",
    "light snow": "Leichter Schneefall",
    "snow": "Schneefall",
    "heavy snow": "Starker Schneefall",
    "sleet": "Schneeregen",
    "light shower snow": "Leichte Schneeschauer",
    "shower snow": "Schneeschauer",
    "heavy shower snow": "Starke Schneeschauer",
    "mist": "Nebel",
    "smoke": "Rauch",
    "haze": "Dunst",
    "fog": "Nebel",
    "sand": "Sand",
    "dust": "Staub",
    "squalls": "Böen",
    "tornado": "Tornado",
    "thunderstorm": "Gewitter",
    "thunderstorm with light rain": "Gewitter mit leichtem Regen",
    "thunderstorm with rain": "Gewitter mit Regen",
    "thunderstorm with heavy rain": "Gewitter mit starkem Regen"
};


// Aktuellen Tag anzeigen
function displayDate() {
    const today = new Date();

    dayEl.textContent = days[today.getDay()];

    const date = today.getDate();

    const monthNames = [
        "Januar",
        "Februar",
        "März",
        "April",
        "Mai",
        "Juni",
        "Juli",
        "August",
        "September",
        "Oktober",
        "November",
        "Dezember"
    ];

    const month = monthNames[today.getMonth()];
    const year = today.getFullYear();

    dateEl.textContent = `${date}. ${month} ${year}`;
}

displayDate();


// Suche
btnEl.addEventListener("click", (e) => {
    e.preventDefault();

    const search = inputEl.value.trim();

    if (search !== "") {
        inputEl.value = "";
        findLocation(search);
    } else {
        showError("Bitte gib einen Ort oder ein Land ein.");
    }
});


// Wetter für einen Ort laden
async function findLocation(name) {

    iconsContainer.innerHTML = `
        <h2 class="weather_temp">...</h2>
        <h3 class="cloudtxt">Wetter wird geladen...</h3>
    `;

    dayInfoEl.innerHTML = "";
    listContentEl.innerHTML = "";

    try {

        const API_URL =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(name)}&appid=${API}&units=metric`;

        const response = await fetch(API_URL);
        const result = await response.json();

        console.log(result);

        if (result.cod === 200) {

            const imageContent = displayImageContent(result);
            const rightSide = rightSideContent(result);

            displayForeCast(
                result.coord.lat,
                result.coord.lon
            );

            setTimeout(() => {

                iconsContainer.innerHTML = imageContent;

                iconsContainer.classList.add("fadeIn");

                dayInfoEl.innerHTML = rightSide;

            }, 500);

        } else {

            showError("Der Ort wurde nicht gefunden.");

        }

    } catch (error) {

        console.error(error);

        showError(
            "Die Wetterdaten konnten nicht geladen werden."
        );
    }
}


// Fehler anzeigen
function showError(message) {

    iconsContainer.innerHTML = `
        <h2 class="weather_temp">⚠️</h2>
        <h3 class="cloudtxt">${message}</h3>
    `;

    dayInfoEl.innerHTML = "";
    listContentEl.innerHTML = "";
}


// Haupt-Wetteranzeige
function displayImageContent(data) {

    const originalDescription =
        data.weather[0].description;

    const description =
        weatherTranslations[originalDescription.toLowerCase()]
        || originalDescription;

    return `
        <img
            src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png"
            alt="${description}"
        >

        <h2 class="weather_temp">
            ${Math.round(data.main.temp)}°C
        </h2>

        <h3 class="cloudtxt">
            ${description}
        </h3>
    `;
}


// Windrichtung berechnen
function getWindDirection(degree) {

    const directions = [
        "N",
        "NO",
        "O",
        "SO",
        "S",
        "SW",
        "W",
        "NW"
    ];

    const index =
        Math.round(degree / 45) % 8;

    const names = {
        N: "Nord",
        NO: "Nordost",
        O: "Ost",
        SO: "Südost",
        S: "Süd",
        SW: "Südwest",
        W: "West",
        NW: "Nordwest"
    };

    return names[directions[index]];
}


// Uhrzeit formatieren
function formatTime(timestamp, timezone) {

    const date = new Date(
        (timestamp + timezone) * 1000
    );

    return date.toISOString().substring(11, 16);
}


// Informationen anzeigen
function rightSideContent(result) {

    const windSpeed =
        (result.wind.speed * 3.6).toFixed(1);

    const windGust =
        result.wind.gust
            ? (result.wind.gust * 3.6).toFixed(1)
            : "--";

    const windDirection =
        result.wind.deg !== undefined
            ? getWindDirection(result.wind.deg)
            : "--";

    const visibility =
        result.visibility
            ? (result.visibility / 1000).toFixed(1)
            : "--";

    const sunrise =
        formatTime(
            result.sys.sunrise,
            result.timezone
        );

    const sunset =
        formatTime(
            result.sys.sunset,
            result.timezone
        );

    return `
        <div class="content">
            <p class="title">ORT</p>
            <span class="value">
                ${result.name}
            </span>
        </div>

        <div class="content">
            <p class="title">TEMPERATUR</p>
            <span class="value">
                ${Math.round(result.main.temp)}°C
            </span>
        </div>

        <div class="content">
            <p class="title">GEFÜHLT</p>
            <span class="value">
                ${Math.round(result.main.feels_like)}°C
            </span>
        </div>

        <div class="content">
            <p class="title">LUFTFEUCHTIGKEIT</p>
            <span class="value">
                ${result.main.humidity}%
            </span>
        </div>

        <div class="content">
            <p class="title">LUFTDRUCK</p>
            <span class="value">
                ${result.main.pressure} hPa
            </span>
        </div>

        <div class="content">
            <p class="title">WIND</p>
            <span class="value">
                ${windSpeed} km/h
            </span>
        </div>

        <div class="content">
            <p class="title">WINDBÖEN</p>
            <span class="value">
                ${windGust} km/h
            </span>
        </div>

        <div class="content">
            <p class="title">WINDRICHTUNG</p>
            <span class="value">
                ${windDirection}
            </span>
        </div>

        <div class="content">
            <p class="title">BEWÖLKUNG</p>
            <span class="value">
                ${result.clouds.all}%
            </span>
        </div>

        <div class="content">
            <p class="title">SICHTWEITE</p>
            <span class="value">
                ${visibility} km
            </span>
        </div>

        <div class="content">
            <p class="title">MIN. TEMPERATUR</p>
            <span class="value">
                ${Math.round(result.main.temp_min)}°C
            </span>
        </div>

        <div class="content">
            <p class="title">MAX. TEMPERATUR</p>
            <span class="value">
                ${Math.round(result.main.temp_max)}°C
            </span>
        </div>

        <div class="content">
            <p class="title">SONNENAUFGANG</p>
            <span class="value">
                ${sunrise}
            </span>
        </div>

        <div class="content">
            <p class="title">SONNENUNTERGANG</p>
            <span class="value">
                ${sunset}
            </span>
        </div>

        <div class="content">
            <p class="title">BREITENGRAD</p>
            <span class="value">
                ${result.coord.lat.toFixed(4)}
            </span>
        </div>

        <div class="content">
            <p class="title">LÄNGENGRAD</p>
            <span class="value">
                ${result.coord.lon.toFixed(4)}
            </span>
        </div>
    `;
}


// Wettervorhersage
async function displayForeCast(lat, lon) {

    try {

        const Forecast_API =
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API}&units=metric&lang=de`;

        const response =
            await fetch(Forecast_API);

        const result =
            await response.json();

        const uniqueForecastDays = [];

        const daysForecast =
            result.list.filter((forecast) => {

                const forecastDate =
                    new Date(forecast.dt_txt)
                        .getDate();

                if (
                    !uniqueForecastDays.includes(
                        forecastDate
                    )
                ) {

                    uniqueForecastDays.push(
                        forecastDate
                    );

                    return true;
                }

                return false;
            });


        daysForecast.forEach(
            (content, index) => {

                if (index <= 3) {

                    listContentEl.insertAdjacentHTML(
                        "afterbegin",
                        forecast(content)
                    );
                }
            }
        );

    } catch (error) {

        console.error(
            "Vorhersage konnte nicht geladen werden:",
            error
        );
    }
}


// Vorhersage eines Tages
function forecast(frContent) {

    const day =
        new Date(frContent.dt_txt);

    const dayName =
        days[day.getDay()];

    const shortDay =
        shortDays[dayName];

    const description =
        weatherTranslations[
            frContent.weather[0]
                .description
                .toLowerCase()
        ]
        || frContent.weather[0].description;

    return `
        <li>

            <img
                src="https://openweathermap.org/img/wn/${frContent.weather[0].icon}@2x.png"
                alt="${description}"
            >

            <span>
                ${shortDay}
            </span>

            <span class="day_temp">
                ${Math.round(frContent.main.temp)}°C
            </span>

        </li>
    `;
}


// ========================================
// KÖLN ALS STANDARDSTADT
// ========================================

findLocation("Köln");