##🌤️ Wetter-App

Eine moderne und übersichtliche Wetter-App, mit der aktuelle Wetterdaten und eine Wettervorhersage für verschiedene Orte angezeigt werden können. Die Wetterdaten werden über die OpenWeatherMap API abgerufen und anschließend übersichtlich in der Web-App dargestellt.

✨ Funktionen

🔎 **Ortssuche** – Beliebige Städte und Länder suchen
🌡️ **Aktuelle Temperatur** – Temperatur in °C
🤗 **Gefühlte Temperatur** – Wie die Temperatur sich anfühlt
💧 **Luftfeuchtigkeit** – In Prozent
📊 **Luftdruck** – In hPa
🌬️ **Windgeschwindigkeit** – In km/h
💨 **Windböen** – Maximale Windgeschwindigkeit in km/h
🧭 **Windrichtung** – Automatisch berechnet (N, NO, O, SO, S, SW, W, NW)
☁️ **Bewölkung** – In Prozent
👁️ **Sichtweite** – In km
🔻 **Mindesttemperatur** – Min. Tagestemperatur
🔺 **Höchsttemperatur** – Max. Tagestemperatur
🌅 **Sonnenaufgang & Sonnenuntergang** – Mit automatischer Zeitzonen-Anpassung
📍 **Geografische Koordinaten** – Breitengrad und Längengrad (bis 4 Dezimalstellen)
📅 **Aktuelles Datum & Wochentag** – Automatisch aktualisiert
🌦️ **Wettervorhersage** – Für die nächsten 4 Tage
🇩🇪 **Deutsche Wetterbeschreibungen** – Alle Wettertexte im Deutschen
⚠️ **Fehlerbehandlung** – Bei ungültigen Orten und Netzwerkfehlern
📱 **Responsive Design** – Optimiert für Desktop, Tablet und Smartphone

🛠️ Technologien

- **HTML5** – Semantische Struktur
- **CSS3** – Modernes Layout mit CSS Grid und Media Queries
- **JavaScript (ES6+)** – Async/Await, Event Listener, DOM-Manipulation
- **Fetch API** – Abrufen der Wetterdaten
- **OpenWeatherMap API** – Aktuelle Wetterdaten und Vorhersage
- **Google Fonts (Poppins, Ruda)** – Moderne Schriftarten

📁 Projektstruktur

```
wetter-app/
│
├── index.html          # HTML-Struktur
├── style.css           # Styling und Layout
├── script.js           # JavaScript-Logik
├── img/
│   └── bg.jpg          # Hintergrundbild für linken Bereich
└── README.md           # Diese Datei
```

🚀 Installation & Setup

**1. Repository klonen:**
```bash
git clone https://github.com/ole1630/wetter-app.git
cd wetter-app
```

**2. API-Key beschaffen:**
- Gehe zu [OpenWeatherMap](https://openweathermap.org/api)
- Registriere dich kostenlos
- Kopiere deinen API-Key

**3. API-Key eintragen:**
Öffne `script.js` und ersetze den Platzhalter:
```javascript
const API = "DEIN_API_KEY";
```

⚠️ **Sicherheitshinweis:** Der API-Key wird aktuell öffentlich im Code gespeichert. Für Produktionsumgebungen sollte eine Backend-Lösung oder ein API-Proxy verwendet werden.

**4. App starten:**
- Öffne `index.html` direkt im Browser, oder
- Verwende einen lokalen Server (z.B. Live Server in VS Code)

🎯 Verwendung

**Beim Start:**
- Die App lädt automatisch die Wetterdaten für **Köln**

**Ortssuche:**
1. Gib einen Ort oder ein Land im Suchfeld ein
2. Klicke "Suchen" oder drücke Enter
3. Die Wetterdaten werden geladen und angezeigt

**Beispiele für gültige Eingaben:**
- Berlin
- Hamburg
- München
- Amsterdam
- London
- Paris
- New York
- Tokyo
- Sydney

🌡️ Angezeigte Wetterinformationen

Die App zeigt folgende detaillierte Informationen an:

| Anzeige | Beschreibung |
|---------|-------------|
| 📍 ORT | Name des Standorts |
| 🌡️ TEMPERATUR | Aktuelle Temperatur in °C |
| 🤗 GEFÜHLT | Gefühlte Temperatur in °C |
| 💧 LUFTFEUCHTIGKEIT | Luftfeuchtigkeit in Prozent |
| 📊 LUFTDRUCK | Luftdruck in hPa |
| 🌬️ WIND | Windgeschwindigkeit in km/h |
| 💨 WINDBÖEN | Windböen in km/h (oder `--` falls nicht verfügbar) |
| 🧭 WINDRICHTUNG | Richtung: Nord, Nordost, Ost, usw. |
| ☁️ BEWÖLKUNG | Bewölkung in Prozent |
| 👁️ SICHTWEITE | Sichtweite in km |
| 🔻 MIN. TEMPERATUR | Minimale Tagestemperatur |
| 🔺 MAX. TEMPERATUR | Maximale Tagestemperatur |
| 🌅 SONNENAUFGANG | Zeitpunkt in lokaler Zeit (HH:MM) |
| 🌇 SONNENUNTERGANG | Zeitpunkt in lokaler Zeit (HH:MM) |
| 🌐 BREITENGRAD | Geografischer Breitengrad (bis 4 Dezimalstellen) |
| 🌐 LÄNGENGRAD | Geografischer Längengrad (bis 4 Dezimalstellen) |

🌦️ Wettervorhersage

Die App zeigt eine **4-Tage-Vorhersage** mit:
- 📅 Wochentag (Abkürzung: Mo, Di, Mi, etc.)
- 🌤️ Wettersymbol von OpenWeatherMap
- 🌡️ Durchschnittstemperatur in °C

**Interaktion:** Fahre mit der Maus über einen Tag, um ihn hervorzuheben.

🇩🇪 Deutsche Wetterbeschreibungen

Die API liefert englische Beschreibungen. Die App übersetzt diese automatisch ins Deutsche:

| Englisch | Deutsch |
|----------|---------|
| clear sky | Klarer Himmel |
| few clouds | Wenige Wolken |
| scattered clouds | Aufgelockerte Bewölkung |
| broken clouds | Stark bewölkt |
| overcast clouds | Bedeckte Wolken |
| light rain | Leichter Regen |
| moderate rain | Mäßiger Regen |
| heavy intensity rain | Starker Regen |
| snow | Schneefall |
| thunderstorm | Gewitter |
| mist / fog | Nebel |
| ... | (und viele weitere) |

Die vollständige Übersetzungstabelle befindet sich in `script.js` (Array `weatherTranslations`).

🧭 Windrichtung-Berechnung

Die Windrichtung wird aus dem **Windwinkel (Grad)** automatisch berechnet:
```
0°   → Nord
45°  → Nordost
90°  → Ost
135° → Südost
180° → Süd
225° → Südwest
270° → West
315° → Nordwest
```

🌅 Zeitzonen-Anpassung

Sonnenaufgang und Sonnenuntergang werden basierend auf der **lokalen Zeitzone des Ortes** berechnet:
```javascript
function formatTime(timestamp, timezone) {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toISOString().substring(11, 16); // HH:MM
}
```

⚠️ Fehlerbehandlung

**Ungültiger Ort:**
```
⚠️ Der Ort wurde nicht gefunden.
```

**Netzwerkfehler oder API-Fehler:**
```
⚠️ Die Wetterdaten konnten nicht geladen werden.
```

**Leeres Suchfeld:**
```
Bitte gib einen Ort oder ein Land ein.
```

🎨 Benutzeroberfläche & Layout

Die App ist in zwei Hauptbereiche aufgeteilt:

**Linker Bereich (40%)** – `img_section`
- Hintergrundbild mit blauem Gradient-Overlay
- Aktueller Wochentag
- Aktuelles Datum (z.B. "31. August 2026")
- Großes Wetter-Symbol (4x Größe von OpenWeatherMap)
- Aktuelle Temperatur (große Schrift)
- Wetterbeschreibung

**Rechter Bereich (60%)** – `content_section`
- 🔎 Suchfeld mit "Suchen"-Button
- 📋 Detaillierte Wetterinformationen (scrollbar)
- 🌦️ 4-Tage-Vorhersage mit interaktiven Hover-Effekten

**Responsive Design:**
- **Desktop (> 700px):** Zwei-spaltig (Grid-Layout)
- **Tablet/Handy (≤ 700px):** Ein-spaltig (übereinander)
- **Kleine Smartphones (≤ 400px):** Kompakte Schriftgrößen und Abstände

💻 Technische Details

**DOM-Manipulation:**
```javascript
// Elemente selektieren
const dayEl = document.querySelector(".default_day");
const inputEl = document.querySelector(".input_field");
const dayInfoEl = document.querySelector(".day_info");

// Inhalt aktualisieren
dayInfoEl.innerHTML = rightSideContent(result);
```

**Async/Await für API-Anfragen:**
```javascript
async function findLocation(name) {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();
        // Daten verarbeiten
    } catch (error) {
        showError("Die Wetterdaten konnten nicht geladen werden.");
    }
}
```

**Event Listener:**
```javascript
btnEl.addEventListener("click", (e) => {
    e.preventDefault();
    const search = inputEl.value.trim();
    if (search !== "") {
        findLocation(search);
    }
});
```

**Zwei API-Calls:**
1. **Weather API** – Aktuelle Wetterdaten:
   ```
   https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}&units=metric
   ```

2. **Forecast API** – 5-Tage-Vorhersage:
   ```
   https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={key}&units=metric
   ```

🔮 Mögliche Erweiterungen

- 📍 Automatische Standorterkennung (Geolocation API)
- ⭐ Favoriten speichern (LocalStorage)
- 🌙 Dark/Light Mode Toggle
- 🌡️ Umschaltung zwischen °C und °F
- 📊 Wetterdiagramme und Statistiken
- 🧭 Mehr Details zur Windrichtung (Windrose visualisieren)
- 🔐 Backend-API für sichere Key-Verwaltung
- 🕐 Verbesserte Zeitzonen-Unterstützung
- 📱 Progressive Web App (PWA) Features

📝 Lizenz

Dieses Projekt wurde von **Kingeaglegamer** entwickelt.

⭐ Wenn dir das Projekt gefällt, geben Sie dem Repository gerne einen Star!

---

**Entwickelt mit HTML5 · CSS3 · JavaScript · OpenWeatherMap API**
