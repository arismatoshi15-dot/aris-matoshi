# MODULI 3 — PROGRAMIMI

## Funksionet e realizuara
- Shfaqja e destinacioneve nga një varg objektesh JavaScript.
- Kërkimi sipas emrit dhe përshkrimit.
- Filtrimi sipas rajonit dhe kategorisë.
- Filtrimi për të preferuarat.
- Shtimi, leximi, ndryshimi dhe fshirja (CRUD).
- Ruajtja e të dhënave në localStorage.
- Statistikat: numri i destinacioneve, rajoneve dhe të preferuarave.
- Validimi i formularit dhe mesazhet e gabimit/suksesit.
- Dizajn responsive për ekrane të vogla.

## Struktura e kodit
- `index.html`: seksionet semantike, navigimi, kartelat si zonë dinamike dhe formulari.
- `style.css`: variablat CSS, paraqitja dhe media queries.
- `script.js`: të dhënat fillestare, funksionet `loadData`, `saveData`, `render`, `resetForm` dhe event listeners.

## Si funksionon CRUD
1. **Create:** plotësohet formulari dhe objekti shtohet në varg.
2. **Read:** funksioni `render()` lexon vargun dhe krijon kartelat HTML.
3. **Update:** butoni Ndrysho i vendos të dhënat në formular; ruajtja e ndryshimeve përditëson objektin ekzistues.
4. **Delete:** butoni Fshij kërkon konfirmim dhe largon objektin nga vargu.

## Ruajtja
Pas çdo ndryshimi thirret `saveData()`, e cila e kthen vargun në JSON dhe e ruan në localStorage. Në hapjen tjetër, `loadData()` i lexon të dhënat.

## Kufizim teknik
GitHub Pages është hosting statik. Për këtë arsye aplikacioni përdor localStorage dhe nuk lidhet drejtpërdrejt me SQL. Skema SQL dokumenton projektimin e një databaze që mund të përdoret në një version të ardhshëm me backend.
