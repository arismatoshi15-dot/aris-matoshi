# MODULI 5 — PUBLIKIMI

## Para publikimit
- Kontrollo që `index.html` është në nivelin kryesor të repository-t.
- Kontrollo lidhjet e CSS dhe JavaScript.
- Përditëso emrin e autorit dhe lidhjet në README.
- Kontrollo licencën, burimet e fotografive dhe privatësinë.
- Sigurohu që nuk ka fjalëkalime, çelësa API ose të dhëna personale në repository.

## Mjediset
| Mjedisi | Qëllimi | Konfigurimi |
|---|---|---|
| Zhvillim | Kodimi dhe testimi fillestar | VS Code + shfletues lokal |
| Testim | Verifikimi para publikimit | Browser, pajisje të ndryshme |
| Prodhim | Faqja publike | GitHub Pages, branch main, root |

## Komponentët e serverit
GitHub Pages shërben skedarët statikë HTML/CSS/JS përmes HTTPS. Nuk ka backend, databazë SQL aktive apo API të projektit. localStorage ekzekutohet në anën e klientit.

## Hapat e publikimit
1. Hyr në GitHub dhe krijo repository `explore-kosovo`.
2. Ngarko skedarët dhe dosjet e projektit.
3. Bëj commit me mesazh përshkrues, p.sh. `Shto versionin fillestar të Explore Kosovo`.
4. Shko te Settings → Pages.
5. Zgjidh Deploy from a branch → `main` → `/(root)` → Save.
6. Prit derisa GitHub Pages të japë URL-në.
7. Hape URL-në dhe kryej smoke test: ngarkimi, kërkimi, filtri dhe shtimi i një destinacioni.
8. Kopjo URL-në e repository-t dhe URL-në e GitHub Pages në README dhe në formularin e dorëzimit.

## Siguria dhe privatësia
Përdor vetëm përmbajtje publike që lejohet të ripërdoret. Mos publiko të dhëna personale. Në versionin aktual nuk ka hyrje përdoruesi dhe nuk dërgohen të dhëna në server. Për një version real me backend do të kërkohej validim server-side, kontroll i qasjes, HTTPS dhe kopje rezervë.

## Rikthimi (rollback)
Nëse publikimi i fundit ka gabim, kthejuni commit-it të mëparshëm të qëndrueshëm përmes GitHub (revert commit), pastaj verifiko faqen përsëri.

## Dorëzimi në Google Classroom
Te detyra → “Puna jote” bashkëngjit dy lidhje:
1. GitHub repository.
2. GitHub Pages.
Pastaj kliko **Dorëzo**.
