# MODULI 4 — TESTIMI

## Qëllimi dhe strategjia
Testohet në mënyrë manuale funksionaliteti, validimi, ruajtja dhe përshtatja e ndërfaqes. Testet kryhen në shfletues modern, fillimisht lokalisht dhe përsëri pas publikimit (smoke test).

## Kërkesa të rishkruara për testim
- Kërkimi duhet të shfaqë vetëm destinacionet ku emri ose përshkrimi përmban tekstin e kërkuar.
- Formulari nuk duhet të ruajë destinacion nëse fushat e detyrueshme nuk janë valide.

## Vlerësimi i rrezikut
| Rreziku | Gjasat (1-5) | Dëmi (1-5) | Rezultati | Masë |
|---|---:|---:|---:|---|
| Të dhënat nuk ruhen | 2 | 4 | 8 | Testim i localStorage dhe mesazh gabimi |
| Formular me të dhëna të pasakta | 3 | 3 | 9 | Validim HTML dhe JavaScript |
| Fotografia nuk hapet | 3 | 2 | 6 | URL rezervë dhe kontroll vizual |
| Pamja prishet në telefon | 2 | 4 | 8 | Testim responsive në disa gjerësi |

## Skenarët kryesorë
1. Kërko destinacion me emër të plotë dhe me një pjesë të emrit.
2. Filtro sipas rajonit dhe llojit, veçmas dhe së bashku.
3. Shto destinacion valid dhe provo të dhënat e pavlefshme.
4. Ndrysho, fshi dhe shëno/heq të preferuarat; rifresko faqen për të kontrolluar ruajtjen.

## Test cases
Lista me 12 raste, të dhëna hyrëse, rezultate të pritura dhe gjurmueshmëri gjendet te `../tests/test-cases.md`.

## Raportimi
Plotëso kolonën “Rezultati real” dhe statusin PASS/FAIL vetëm pasi ta kryesh testin në pajisjen tënde. Mos shëno test si të kaluar pa e provuar.
