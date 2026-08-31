🌤️ Wetter-App

Eine moderne und übersichtliche Wetter-App, mit der aktuelle Wetterdaten und eine Wettervorhersage für verschiedene Orte angezeigt werden können.

Die Wetterdaten werden über die OpenWeatherMap API abgerufen und anschließend übersichtlich in der Web-App dargestellt.

✨ Funktionen
🔎 Suche nach Städten und Orten
🌡️ Aktuelle Temperatur
🤗 Gefühlte Temperatur
💧 Luftfeuchtigkeit
📊 Luftdruck
🌬️ Windgeschwindigkeit
💨 Windböen
🧭 Windrichtung
☁️ Bewölkung
👁️ Sichtweite
🔻 Mindesttemperatur
🔺 Höchsttemperatur
🌅 Sonnenaufgang
🌇 Sonnenuntergang
📍 Breitengrad und Längengrad
📅 Anzeige des aktuellen Datums
🌦️ Wettervorhersage für die kommenden Tage
🇩🇪 Deutsche Wetterbeschreibungen
⚠️ Fehlerbehandlung bei ungültigen Orten
📱 Responsive Design
🛠️ Technologien

Für das Projekt wurden folgende Technologien verwendet:

HTML5 – Struktur der Webseite
CSS3 – Gestaltung und Layout
JavaScript – Logik und API-Anbindung
Fetch API – Abrufen der Wetterdaten
OpenWeatherMap API – Wetterdaten und Wettersymbole
📁 Projektstruktur
Wetter-App/
│
├── index.html
├── style.css
├── script.js
└── README.md

🚀 Installation
Repository klonen
git clone https://github.com/DEIN-BENUTZERNAME/DEIN-REPOSITORY.git


Anschließend in den Projektordner wechseln:

cd Wetter-App

🔑 OpenWeatherMap API

Die App benötigt einen API-Key von OpenWeatherMap.

In der Datei script.js wird der API-Key festgelegt:

const API = "DEIN_API_KEY";


Ersetze DEIN_API_KEY durch deinen eigenen API-Key.

⚠️ Wichtig: Ein API-Key sollte nicht öffentlich in einem GitHub-Repository gespeichert werden. Für ein öffentliches Projekt empfiehlt sich eine sichere Backend-Lösung oder ein API-Proxy.

▶️ Anwendung starten

Da es sich um eine einfache HTML-, CSS- und JavaScript-Anwendung handelt, kann die App direkt über index.html geöffnet werden.

Alternativ kann ein lokaler Entwicklungsserver verwendet werden, beispielsweise Live Server in Visual Studio Code.

🔍 Verwendung

Beim Start der Anwendung wird standardmäßig Köln als Stadt geladen.

Über das Suchfeld kann anschließend nach einem anderen Ort gesucht werden.

Beispiele:

Berlin
Hamburg
München
Amsterdam
London
Paris
New York


Nach der Suche werden die aktuellen Wetterdaten des angegebenen Ortes geladen.

🌡️ Wetterinformationen

Die Anwendung zeigt zahlreiche Informationen zum aktuellen Wetter an:

Anzeige	Beschreibung
📍 Ort	Name des Standorts
🌡️ Temperatur	Aktuelle Temperatur in °C
🤗 Gefühlt	Gefühlte Temperatur
💧 Luftfeuchtigkeit	Luftfeuchtigkeit in Prozent
📊 Luftdruck	Luftdruck in hPa
🌬️ Wind	Windgeschwindigkeit in km/h
💨 Windböen	Windböen in km/h
🧭 Windrichtung	Richtung des Windes
☁️ Bewölkung	Bewölkung in Prozent
👁️ Sichtweite	Sichtweite in km
🔻 Min. Temperatur	Minimale Temperatur
🔺 Max. Temperatur	Maximale Temperatur
🌅 Sonnenaufgang	Zeitpunkt des Sonnenaufgangs
🌇 Sonnenuntergang	Zeitpunkt des Sonnenuntergangs
🌐 Breitengrad	Geografischer Breitengrad
🌐 Längengrad	Geografischer Längengrad
🌦️ Wettervorhersage

Neben den aktuellen Wetterdaten zeigt die App eine Wettervorhersage für die kommenden Tage.

Für die einzelnen Tage werden angezeigt:

📅 Wochentag
🌤️ Wettersymbol
🌡️ Temperatur
☁️ Wetterbeschreibung
🇩🇪 Deutsche Wetterbeschreibungen

Die englischen Wetterbeschreibungen der API werden in der Anwendung ins Deutsche übersetzt.

Beispiele:

clear sky       → Klarer Himmel
few clouds      → Wenige Wolken
light rain      → Leichter Regen
moderate rain   → Mäßiger Regen
heavy rain      → Starker Regen
snow            → Schneefall
thunderstorm    → Gewitter
mist            → Nebel
fog             → Nebel

🌬️ Windrichtung

Die Windrichtung wird anhand des Windwinkels automatisch berechnet.

Mögliche Richtungen:

Nord
Nordost
Ost
Südost
Süd
Südwest
West
Nordwest

🌅 Sonnenaufgang und Sonnenuntergang

Die Zeiten für Sonnenaufgang und Sonnenuntergang werden anhand der von der API gelieferten Daten und Zeitzone des jeweiligen Standorts berechnet.

⚠️ Fehlerbehandlung

Wenn ein eingegebener Ort nicht gefunden werden kann, wird eine Fehlermeldung angezeigt.

Beispiel:

⚠️ Der Ort wurde nicht gefunden.


Bei Problemen mit der Verbindung zur Wetter-API erscheint:

⚠️ Die Wetterdaten konnten nicht geladen werden.

🎨 Benutzeroberfläche

Die Anwendung ist in zwei Hauptbereiche aufgeteilt:

Linker Bereich

Hier werden die wichtigsten Wetterinformationen angezeigt:

aktueller Wochentag
aktuelles Datum
Wetter-Symbol
Temperatur
Wetterbeschreibung
Rechter Bereich

Hier befinden sich:

🔎 Suchfeld
🌡️ detaillierte Wetterinformationen
🌦️ Wettervorhersage
📱 Responsive Design

Die Wetter-App wurde so entwickelt, dass sie auf verschiedenen Bildschirmgrößen verwendet werden kann.

Unterstützt werden unter anderem:

💻 Desktop
💻 Laptop
📱 Smartphone
📲 Tablet
🔮 Geplante Erweiterungen

Für zukünftige Versionen könnten folgende Funktionen ergänzt werden:

📍 Automatische Standorterkennung
⭐ Favoriten für Städte
🌙 Dark Mode
🌡️ Umschaltung zwischen °C und °F
📊 Wetterdiagramme
🌧️ Regenwahrscheinlichkeit
☀️ Detailliertere Wettervorhersage
🕐 Verbesserte Zeitzonen-Unterstützung
🔐 Sichere API-Key-Verwaltung
📱 Weitere Verbesserungen für mobile Geräte
👨‍💻 Autor

Kingeaglegamer

Entwickelt mit:

HTML5
CSS3
JavaScript
OpenWeatherMap API


⭐ Wenn dir das Projekt gefällt, kannst du dem Repository gerne einen Star geben!
