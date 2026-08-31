# 🌤️ Wetter-App

Eine moderne und übersichtliche Wetter-App, mit der aktuelle Wetterdaten und eine Wettervorhersage für verschiedene Orte angezeigt werden können. Gebaut mit einem eleganten dunklen Design und modernen Animationen für ein außergewöhnliches Benutzerlebnis.

## Preview

Du kannst die App hier live ansehen: https://ole1630.github.io/wetter-app/

![Wetter-App](https://img.shields.io/badge/Version-1.0.0-blueviolet?style=flat-square)
![Lizenz](https://img.shields.io/badge/Lizenz-MIT-green?style=flat-square)
![Sprachen](https://img.shields.io/badge/HTML-CSS-JavaScript-blue?style=flat-square)

## ✨ Features

### Ortssuche & Wetterdaten
- **🔎 Flexible Ortssuche** - Suche nach beliebigen Städten und Ländern
- **🌡️ Aktuelle Temperatur** - Echtzeit-Temperatur in °C
- **🤗 Gefühlte Temperatur** - Wie sich die Temperatur anfühlt
- **💧 Luftfeuchtigkeit** - In Prozent
- **📊 Luftdruck** - In hPa mit genauen Messwerten

### Wind & Luftqualität
- **🌬️ Windgeschwindigkeit** - In km/h mit Echtzeit-Updates
- **💨 Windböen** - Maximale Windgeschwindigkeit
- **🧭 Windrichtung** - Automatisch berechnet (8 Himmelsrichtungen)
- **☁️ Bewölkung** - In Prozent

### Sicht & Koordinaten
- **👁️ Sichtweite** - In Kilometern
- **📍 GPS-Koordinaten** - Breitengrad und Längengrad (bis 4 Dezimalstellen)
- **🔻 Min. Temperatur** - Minimale Tagestemperatur
- **🔺 Max. Temperatur** - Maximale Tagestemperatur

### Sonne & Zeit
- **🌅 Sonnenaufgang & Sonnenuntergang** - Mit automatischer Zeitzonen-Anpassung
- **📅 Aktuelles Datum & Wochentag** - Automatisch aktualisiert
- **🕐 Lokale Zeitzone** - Für präzise Zeitsynchronisation

### Vorhersage & Übersetzungen
- **🌦️ 4-Tage-Vorhersage** - Mit Wetter-Symbolen und Temperaturen
- **🇩🇪 Deutsche Beschreibungen** - Alle Wettertexte automatisch übersetzt
- **⚠️ Intelligente Fehlerbehandlung** - Bei ungültigen Orten und Netzwerkfehlern
- **📱 Responsive Design** - Perfekt auf Desktop, Tablet und Smartphone

## 🛠️ Technologien

- **HTML5** – Semantische und zugängliche Struktur
- **CSS3** – Modernes Layout mit CSS Grid & Flexbox, Animationen
- **JavaScript (ES6+)** – Async/Await, Event Listener, DOM-Manipulation
- **Fetch API** – Asynchrone API-Abfragen
- **OpenWeatherMap API** – Wetterdaten und Vorhersage
- **Google Fonts (Poppins, Ruda)** – Moderne Schriftarten

## 📁 Projektstruktur

```
wetter-app/
│
├── index.html          # HTML-Struktur mit semantischen Elementen
├── style.css           # Modernes Styling mit CSS Grid & Animationen
├── script.js           # JavaScript-Logik für API und UI
├── img/
│   └── bg.jpg          # Hintergrundbild für linken Bereich
└── README.md           # Diese Datei
```

## 🚀 Quick Start

### Voraussetzungen
- Ein moderner Webbrowser (Chrome, Firefox, Safari, Edge)
- OpenWeatherMap API-Key (kostenlos)

### Installation

**1. Repository klonen:**
```bash
git clone https://github.com/ole1630/wetter-app.git
cd wetter-app
```

**2. API-Key beschaffen:**
- Besuche [OpenWeatherMap](https://openweathermap.org/api)
- Registriere dich kostenlos
- Kopiere deinen API-Key

**3. API-Key eintragen:**
Öffne `script.js` und ersetze:
```javascript
const API = "DEIN_API_KEY";
```
mit deinem tatsächlichen API-Key.

⚠️ **Sicherheitshinweis:** Der API-Key wird aktuell öffentlich im Code gespeichert. Für Produktionsumgebungen sollte eine Backend-Lösung oder ein API-Proxy verwendet werden.

**4. App starten:**
- Öffne `index.html` direkt im Browser, oder
- Verwende einen lokalen Server (z.B. Live Server in VS Code)

## 🎯 Verwendung

### Beim Start
- Die App lädt automatisch Wetterdaten für **Köln**

### Ortssuche
1. Gib einen Ort oder ein Land im Suchfeld ein
2. Klicke "Suchen" oder drücke Enter
3. Die Wetterdaten werden geladen und angezeigt

### Beispiele für gültige Eingaben
- Berlin
- Hamburg
- München
- Amsterdam
- London
- Paris
- New York
- Tokyo
- Sydney

## 🌡️ Angezeigte Wetterinformationen

Die App zeigt umfassende Wetterinformationen an:

| Anzeige | Beschreibung | Einheit |
|---------|-------------|--------|
| 📍 ORT | Name des Standorts | Text |
| 🌡️ TEMPERATUR | Aktuelle Temperatur | °C |
| 🤗 GEFÜHLT | Gefühlte Temperatur | °C |
| 💧 LUFTFEUCHTIGKEIT | Luftfeuchtigkeit | % |
| 📊 LUFTDRUCK | Luftdruck | hPa |
| 🌬️ WIND | Windgeschwindigkeit | km/h |
| 💨 WINDBÖEN | Windböen | km/h |
| 🧭 WINDRICHTUNG | Wind-Himmelsrichtung | Text |
| ☁️ BEWÖLKUNG | Bewölkung | % |
| 👁️ SICHTWEITE | Sichtweite | km |
| 🔻 MIN. TEMPERATUR | Minimale Tagestemperatur | °C |
| 🔺 MAX. TEMPERATUR | Maximale Tagestemperatur | °C |
| 🌅 SONNENAUFGANG | Zeitpunkt des Sonnenaufgangs | HH:MM |
| 🌇 SONNENUNTERGANG | Zeitpunkt des Sonnenuntergangs | HH:MM |
| 🌐 BREITENGRAD | Geografischer Breitengrad | Dezimalgrad |
| 🌐 LÄNGENGRAD | Geografischer Längengrad | Dezimalgrad |

## 🌦️ 4-Tage-Vorhersage

Die App zeigt eine Wettervorhersage für die nächsten 4 Tage mit:
- 📅 **Wochentag** (Abkürzung: Mo, Di, Mi, Do, etc.)
- 🌤️ **Wettersymbol** von OpenWeatherMap
- 🌡️ **Durchschnittstemperatur** in °C

**Interaktion:** Fahre mit der Maus über einen Tag, um ihn hervorzuheben.

## 🇩🇪 Deutsche Wetterbeschreibungen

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
| very heavy rain | Sehr starker Regen |
| snow | Schneefall |
| thunderstorm | Gewitter |
| mist / fog | Nebel |
| ... | (und viele weitere im Code) |

Die komplette Übersetzungstabelle befindet sich in `script.js` im `weatherTranslations`-Array.

## 🧭 Windrichtung-Berechnung

Die Windrichtung wird automatisch aus dem Windwinkel (Grad) berechnet:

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

**Algorithmus:**
```javascript
const index = Math.round(degree / 45) % 8;
const directions = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"];
```

## 🌅 Zeitzonen-Anpassung

Sonnenaufgang und Sonnenuntergang werden basierend auf der **lokalen Zeitzone des Ortes** präzise berechnet:

```javascript
function formatTime(timestamp, timezone) {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toISOString().substring(11, 16); // HH:MM
}
```

## ⚠️ Fehlerbehandlung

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

## 🎨 Design-Features

### Farbschema
- **Primärer Gradient:** Blau zu Dunkelblau (#5c6bc0 → #0d47a1)
- **Suchbutton:** Violett (#5c6bc0)
- **Hintergrund:** Dunkles Grau (#37474f, #232931)
- **Hover-Effekte:** Aufgehellte Farben mit Skalierungsanimation

### Animationen
- Fade-In Animation beim Laden
- Smooth Transitions auf allen interaktiven Elementen
- Hover-Effekte auf Vorhersage-Elementen (1.1x Skalierung)
- Pulsing Loading-Animation

## 🎨 Benutzeroberfläche & Layout

Die App ist in zwei Hauptbereiche aufgeteilt (Desktop-Ansicht):

### Linker Bereich (40%) – `.img_section`
- Hintergrundbild mit blauem Gradient-Overlay (Opacity: 0.5)
- Aktueller Wochentag in großer Schrift (3rem)
- Aktuelles Datum (z.B. "31. August 2026")
- Großes Wetter-Symbol (4x Größe: @4x.png)
- Aktuelle Temperatur in XXL-Schrift (4rem, 800 Gewicht)
- Wetterbeschreibung in Deutsch

### Rechter Bereich (60%) – `.content_section`
- 🔎 Suchfeld mit "Suchen"-Button (Position: absolut)
- 📋 Detaillierte Wetterinformationen (max-height: 450px, scrollbar)
- 🌦️ 4-Tage-Vorhersage mit Flex-Layout

**Responsive Design:**
- **Desktop (> 700px):** Zwei-spaltig (Grid: 3fr 4fr)
- **Tablet/Handy (≤ 700px):** Ein-spaltig (übereinander)
- **Kleine Smartphones (≤ 400px):** Kompakte Schriftgrößen

## 💻 Technische Details

### DOM-Manipulation
```javascript
// Elemente selektieren
const dayEl = document.querySelector(".default_day");
const inputEl = document.querySelector(".input_field");
const dayInfoEl = document.querySelector(".day_info");
const listContentEl = document.querySelector(".list_content ul");

// Inhalt dynamisch aktualisieren
dayInfoEl.innerHTML = rightSideContent(result);
listContentEl.insertAdjacentHTML("afterbegin", forecast(content));
```

### Async/Await für API-Anfragen
```javascript
async function findLocation(name) {
    try {
        const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(name)}&appid=${API}&units=metric`;
        const response = await fetch(API_URL);
        const result = await response.json();
        
        if (result.cod === 200) {
            // Daten verarbeiten
        } else {
            showError("Der Ort wurde nicht gefunden.");
        }
    } catch (error) {
        showError("Die Wetterdaten konnten nicht geladen werden.");
    }
}
```

### Event Listener
```javascript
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
```

### Zwei API-Endpoints

**1. Weather API** – Aktuelle Wetterdaten:
```
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}&units=metric
```

**2. Forecast API** – 5-Tage-Vorhersage:
```
https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={key}&units=metric&lang=de
```

### Datenverarbeitung
- Temperatur: `Math.round(data.main.temp)` für Ganzzahlen
- Windgeschwindigkeit: `(m/s * 3.6).toFixed(1)` für km/h
- Sichtweite: `(visibility / 1000).toFixed(1)` für km
- Koordinaten: `.toFixed(4)` für 4 Dezimalstellen
- Zeit: `toISOString().substring(11, 16)` für HH:MM Format

## 🔐 Sicherheitshinweise

⚠️ **Wichtig:** Diese App ist nur für den persönlichen und bildungszwecke gedacht.

- Alle Analysen finden **lokal im Browser** statt
- Keine Wetterdaten werden an externe Server gesendet (außer OpenWeatherMap)
- Der API-Key ist in der `script.js` sichtbar – **nicht öffentlich verwenden!**
- Quellcode ist öffentlich und inspizierbar
- Für Produktionsumgebungen: Backend-API verwenden

## 🌐 Browser-Kompatibilität

| Browser | Unterstützung |
|---------|---------------|
| Chrome  | ✅ Vollständig |
| Firefox | ✅ Vollständig |
| Safari  | ✅ Vollständig |
| Edge    | ✅ Vollständig |
| Opera   | ✅ Vollständig |
| IE 11   | ❌ Nicht unterstützt |

## 📱 Responsive Breakpoints

- **Desktop:** 1024px und darüber
- **Tablet:** 768px bis 1023px
- **Handy:** Unter 768px
- **Kleine Geräte:** Unter 400px

## 🚀 Mögliche Erweiterungen

Zukünftige Features könnten sein:
- [ ] Automatische Standorterkennung (Geolocation API)
- [ ] Favoritenstädte speichern (LocalStorage)
- [ ] Dark/Light Mode Toggle
- [ ] Umschaltung zwischen °C und °F
- [ ] Wetterdiagramme und Statistiken
- [ ] Regenwahrscheinlichkeit anzeigen
- [ ] Pollen- und UV-Index
- [ ] Mehrsprachige Unterstützung
- [ ] Progressive Web App (PWA) Features
- [ ] Push-Benachrichtigungen für Warnungen

## 📝 Lizenz

Dieses Projekt ist unter der MIT-Lizenz lizenziert.

## 🤝 Beitragen

Beiträge sind willkommen! Bitte:
1. Forke das Repository
2. Erstelle einen Feature-Branch (`git checkout -b feature/AmazingFeature`)
3. Committe deine Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Push zum Branch (`git push origin feature/AmazingFeature`)
5. Öffne einen Pull Request

## 📧 Support

Für Probleme, Fragen oder Vorschläge:
- Öffne ein Issue auf GitHub
- Überprüfe die vorhandene Dokumentation
- Schaue die Code-Kommentare an

## 🙏 Danksagungen

- Inspiriert von modernem Web-Design
- Gebaut mit Accessibility im Blick
- Wetterdaten von OpenWeatherMap

---

**Entwickelt mit ❤️ von Kingeaglegamer**

### Schnelle Links
- 🔗 [GitHub Repository](https://github.com/ole1630/wetter-app)
- 🌍 [OpenWeatherMap API](https://openweathermap.org/api)
- 📖 [MDN Web Docs](https://developer.mozilla.org/)

---

*Zuletzt aktualisiert: August 2026*
