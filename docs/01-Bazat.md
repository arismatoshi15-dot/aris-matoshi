# MODULI 1 — BAZAT

## 1.1 Përshkrimi i produktit
Explore Kosovo është aplikacion web informues për turizmin në Kosovë. Qëllimi është t'u ofrojë vizitorëve një mënyrë të thjeshtë për të zbuluar destinacione sipas rajonit dhe kategorisë. Përdoruesi mund të kërkojë, filtrojë, ruajë të preferuarat dhe të menaxhojë destinacione në versionin demonstrues.

**Lloji:** aplikacion web statik, informues dhe interaktiv.  
**Përdoruesit:** turistë, nxënës, banorë dhe persona që kërkojnë ide për udhëtime.  
**Problemi:** informacioni për destinacionet mund të jetë i shpërndarë; projekti e organizon në një faqe të vetme.

## 1.2 Arkitektura me tri shtresa
1. **Shtresa e prezantimit (Presentation):** `index.html` dhe `style.css`; shfaq përmbajtjen dhe ndërfaqen.
2. **Shtresa e logjikës (Application):** `script.js`; kryen kërkimin, filtrimin, validimin dhe CRUD.
3. **Shtresa e të dhënave (Data):** `localStorage` në versionin statik; `database/schema.sql` për modelin e databazës relacionale të propozuar.

Në publikimin GitHub Pages përdoret localStorage, sepse GitHub Pages nuk ekzekuton server SQL. Skema SQL është projektim dhe demonstrim akademik, jo lidhje aktive me faqen.

## 1.3 Fazat e SDLC-së
| Faza | Çfarë bëhet në projekt |
|---|---|
| Planifikimi | Përcaktohet tema, qëllimi dhe grupi i përdoruesve. |
| Analiza | Mblidhen kërkesat funksionale dhe jofunksionale. |
| Dizajnimi | Përgatiten skica, modeli ERD dhe struktura e faqeve. |
| Zhvillimi | Shkruhen HTML, CSS, JavaScript dhe SQL. |
| Testimi | Testohen kërkimi, filtrat, CRUD, validimi dhe pamja responsive. |
| Publikimi dhe mirëmbajtja | Projekti publikohet në GitHub Pages dhe përditësohet sipas nevojës. |

## 1.4 Roli i teknologjive
- HTML krijon strukturën dhe elementet semantike.
- CSS përcakton paraqitjen, ngjyrat dhe përshtatjen në madhësi të ndryshme.
- JavaScript shton ndërveprimin dhe manipulon të dhënat.
- SQL përshkruan tabelat, lidhjet dhe kufizimet e databazës.
- localStorage ruan të dhënat e krijuara nga përdoruesi në shfletues.

## 1.5 Flowchart dhe pseudokod
Flowchart-i gjendet te `flowchart.mmd`. Pseudokodi:

```text
FILLIM
  Lexo destinacionet nga localStorage
  NËSE nuk ka të dhëna
      Ngarko listën fillestare
  FUND NËSE
  PËRSËRIT për çdo destinacion
      Shfaq kartelën e destinacionit
  FUND PËRSËRIT
  Lexo kërkimin dhe filtrat
  PËR çdo destinacion
      NËSE emri/përshkrimi përputhet DHE rajoni/lloji përputhen
          Shfaq destinacionin
      PËRNDRYSHE
          Mos e shfaq
      FUND NËSE
  FUND PËR
  NËSE përdoruesi dërgon formularin
      Kontrollo fushat
      NËSE të dhënat janë valide
          Shto ose përditëso destinacionin
          Ruaj në localStorage
      PËRNDRYSHE
          Shfaq mesazh gabimi
      FUND NËSE
  FUND NËSE
FUND
```

## 1.6 Tabelat dhe të dhënat
- `regions`: emrat e rajoneve.
- `categories`: llojet e destinacioneve.
- `users`: përdorues demonstrues në modelin SQL.
- `destinations`: emri, përshkrimi, fotografia, rajoni dhe kategoria.
- `favorites`: lidh përdoruesit me destinacionet e preferuara.

## 1.7 Licencat, privatësia dhe siguria
Kodi ka licencë MIT (shih `LICENSE`). Fotografitë dhe fontet janë materiale të jashtme dhe duhet të respektohen kushtet e burimeve përkatëse. Aplikacioni nuk mbledh të dhëna personale. Të dhënat e formularit ruhen lokalisht. Në një version real, do të nevojiteshin autentikimi, autorizimi, validimi në server, mbrojtja nga sulmet dhe politika e privatësisë.

## 1.8 Vlerësimi orientues i kostos
Shembull llogaritjeje për një projekt të vogël shkollor (vlerat janë supozime për ushtrim, jo ofertë reale):
- Puna: 12 orë × 5 €/orë = 60 €
- Shpenzime të tjera: 5 €
- Nëntotali: 65 €
- Fitimi i supozuar: 10% × 65 € = 6.50 €
- **Çmimi i llogaritur: 71.50 €**

Formula: `(orët × tarifa për orë + shpenzimet) + fitimi`.
