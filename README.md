# Explore Kosovo — Turizmi në Kosovë

**Lloji i projektit:** aplikacion web informues dhe demonstrues  
**Autori:** [Shkruaj emrin dhe mbiemrin]  
**Viti:** 2026  
**Gjuha e ndërfaqes:** Shqip

## Përshkrimi
Explore Kosovo është një aplikacion i vogël web që prezanton destinacione turistike në Kosovë. Vizitori mund të shfletojë vende, të kërkojë sipas emrit ose përshkrimit, të filtrojë sipas rajonit dhe llojit, të shënojë të preferuarat dhe të shtojë, ndryshojë ose fshijë destinacione.

## Teknologjitë
- **HTML5:** struktura semantike dhe formularët.
- **CSS3:** dizajni, ngjyrat dhe përshtatja për telefona.
- **JavaScript:** kërkimi, filtrimi, statistikat dhe operacionet CRUD.
- **SQL:** skema relacionale dhe të dhënat shembull në dosjen `database/`. SQL është pjesë dokumentuese e projektit; versioni statik i GitHub Pages nuk lidhet me server SQL.
- **localStorage:** ruan ndryshimet në shfletuesin e përdoruesit.

## Si hapet projekti lokalisht
1. Shkarko ose klono repository-n.
2. Hape dosjen në Visual Studio Code.
3. Hape `index.html` në shfletues, ose përdor Live Server.
4. Për të kthyer të dhënat në gjendjen fillestare, pastro të dhënat e faqes në shfletues (localStorage).

## Struktura
```text
Explore_Kosovo_Project/
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
├── .gitignore
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── invalid_tests.sql
├── docs/
│   ├── 01-Bazat.md
│   ├── 02-Dizajnimi.md
│   ├── 03-Programimi.md
│   ├── 04-Testimi.md
│   ├── 05-Publikimi.md
│   ├── flowchart.mmd
│   ├── erd.mmd
│   └── prezantimi.md
└── tests/
    └── test-cases.md
```

## Publikimi në GitHub Pages
1. Krijo repository publik me emrin `explore-kosovo`.
2. Ngarko të gjithë skedarët e kësaj dosjeje në nivelin kryesor të repository-t.
3. Hape **Settings → Pages**.
4. Te **Build and deployment**, zgjidh **Deploy from a branch**, branch `main`, folder `/ (root)`, pastaj **Save**.
5. Prit për publikim dhe hape adresën që shfaqet te GitHub Pages.
6. Testo faqen e publikuar në telefon dhe kompjuter.

**Repository:** [Vendos URL-në e repository-t]  
**GitHub Pages:** [Vendos URL-në e publikuar]

## Përdorimi i inteligjencës artificiale
Ky projekt është përgatitur me ndihmën e ChatGPT (IA) për strukturimin e materialeve, krijimin fillestar të kodit dhe dokumentacionit. Autori duhet ta kontrollojë, ta përshtatë dhe ta kuptojë çdo pjesë të projektit para dorëzimit. Gjatë prezantimit, autori duhet të shpjegojë vetë funksionimin e kodit.

## Licenca dhe materialet
Kodi shpërndahet sipas licencës MIT (shih `LICENSE`). Fotografitë ngarkohen nga URL të jashtme të Unsplash dhe varen nga kushtet e përdorimit të burimit. Fontet merren nga Google Fonts. Përpara publikimit përfundimtar, verifiko kushtet/licencat e secilit material dhe zëvendëso çdo material që nuk lejohet të ripërdoret.

## Privatësia
Aplikacioni nuk kërkon emër, email apo të dhëna personale. Të dhënat e destinacioneve të shtuara ruhen vetëm në localStorage të shfletuesit dhe nuk dërgohen në server. Mos vendos të dhëna personale në përshkrime.

## Kufizime të njohura
- Nuk ka llogari përdoruesish, server ose bazë SQL aktive.
- Të dhënat lokale nuk sinkronizohen mes pajisjeve.
- Disa fotografi kërkojnë internet dhe mund të ndryshojnë në disponueshmëri.
