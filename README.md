# MathPlay – Interactive Math Learning Platform (React + SCORM 1.2)

**MathPlay** ist eine zweisprachige (**Englisch Standard**, umschaltbar auf **Deutsch**) interaktive Webanwendung für Studierende zum praktischen Trainieren mathematischer Funktionen. Die Anwendung läuft sowohl lokal im Browser (Standalone-Modus) als auch als vollständig kompatibles **SCORM-1.2-Paket in Moodle**.

---

## Inhaltlicher Aufbau

### 3 Themenbereiche (26 Aufgaben · 40 Punkte insgesamt)
1. **Types of Functions / Verschiedene Arten von Funktionen** *(Blau)*: **8 Aufgaben** (3× Graphen zuordnen [4 Pkt], 5× Graphen zeichnen mit Schwerpunkt auf quadratischen Funktionen Grad 2 [10 Pkt]) · **14 Punkte**.
2. **Shifting Functions / Verschiebung von Funktionen** *(Grün)*: **9 Aufgaben** (6× Graphen zuordnen [6 Pkt], 3× Drag & Drop [6 Pkt]) · **12 Punkte**.
3. **Reflecting Functions / Spiegelung von Funktionen** *(Violett)*: **9 Aufgaben** (4× Graphen zuordnen [4 Pkt], 5× Graphen zeichnen [10 Pkt]) · **14 Punkte**.

Alle Aufgaben laufen innerhalb jedes Bereichs sequenziell ohne Schwierigkeitsstufen. Bei einer falschen Antwort wird die Lösung niemals verraten – Studierende erhalten einen gezielten Hinweis und können jede Aufgabe beliebig oft korrigieren, um die volle Punktzahl (**40 / 40 Punkte**) zu erreichen.

---

## Installation & lokale Entwicklung

```bash
npm install
npm run dev
```

Die Anwendung startet standardmäßig auf **Englisch** (`EN`) mit einem **EN | DE**-Umschalter direkt neben dem „Resume learning“-Button in der oberen Navigationsleiste.

---

## Automatisierte Tests

```bash
npm test
npm run lint
```

Getestet werden u. a.:
- Vollständigkeit aller 26 Aufgaben (8 + 9 + 9) über alle 3 Themenbereiche (40 Punkte insgesamt)
- Zweisprachige Vollständigkeit (EN & DE) aller Aufgaben, Hinweise und Erklärungen
- Mathematische Funktionsauswertung & Kontrollpunkt-Graphenvalidierung
- Volle Punktzahl nach erfolgreichem Neuversuch
- SCORM-Bewertungsstatus (`incomplete`, `completed`, `passed` ab 24/40 Punkten bzw. 60 %)
- Kompakte `cmi.suspend_data`-Serialisierung (< 4096 Zeichen) & SCORM-1.2-Lebenszyklus

---

## Build & SCORM-1.2-ZIP-Export

```bash
npm run build
npm run build:scorm
```

Erzeugt das fertige Moodle-Lernpaket **`mathplay-scorm-1.2.zip`** inklusive automatisch generierter `imsmanifest.xml` im Wurzelverzeichnis des Archivs.
