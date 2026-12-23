# TEST CASES — EXPLORE KOSOVO

Plotëso kolonat “Rezultati real” dhe “Statusi” pasi t'i kryesh testet. Përdor PASS vetëm kur rezultati real përputhet me rezultatin e pritur.

| ID | Funksioni | Të dhënat / veprimi | Rezultati i pritur | Lloji | Rezultati real | Statusi |
|---|---|---|---|---|---|---|
| TC01 | Hapja | Hap index.html | Shfaqet titulli dhe lista e destinacioneve | Pozitiv | Plotëso | Në pritje |
| TC02 | Kërkimi | Shkruaj “Prizren” | Shfaqet Kalaja e Prizrenit | Ekuivalencë | Plotëso | Në pritje |
| TC03 | Kërkimi | Shkruaj tekst që nuk ekziston | Shfaqet mesazhi pa rezultate | Kufiri/negativ | Plotëso | Në pritje |
| TC04 | Rajoni | Zgjedh “Pejë” | Shfaqen vetëm destinacionet e Pejës | Pozitiv | Plotëso | Në pritje |
| TC05 | Lloji | Zgjedh “Natyrë” | Shfaqen vetëm vendet e natyrës | Pozitiv | Plotëso | Në pritje |
| TC06 | Kombinimi i filtrave | Rajoni Pejë + Natyrë | Shfaqen rezultatet që plotësojnë të dy kushtet | Kombinim | Plotëso | Në pritje |
| TC07 | Preferuarat | Aktivizo “Vetëm të preferuarat” | Shfaqen vetëm të preferuarat | Pozitiv | Plotëso | Në pritje |
| TC08 | Shtimi | Plotëso të gjitha fushat me të dhëna valide | Krijohet kartela e re | Pozitiv | Plotëso | Në pritje |
| TC09 | Validimi | Lëre emrin bosh | Shfletuesi ndalon dërgimin e formularit | Kufiri/negativ | Plotëso | Në pritje |
| TC10 | Ndryshimi | Ndrysho emrin e një destinacioni të shtuar | Kartela paraqet emrin e ri | Pozitiv | Plotëso | Në pritje |
| TC11 | Fshirja | Fshij destinacionin e shtuar dhe konfirmo | Kartela largohet nga lista | Pozitiv | Plotëso | Në pritje |
| TC12 | Ruajtja | Shto destinacion, rifresko faqen | Destinacioni vazhdon të shfaqet | Persistencë | Plotëso | Në pritje |

## Gjurmueshmëria
| Kërkesa | Testet |
|---|---|
| Shfaqja e destinacioneve | TC01 |
| Kërkimi | TC02, TC03 |
| Filtrimi | TC04, TC05, TC06 |
| Të preferuarat | TC07 |
| Shtimi dhe validimi | TC08, TC09 |
| Ndryshimi dhe fshirja | TC10, TC11 |
| Ruajtja lokale | TC12 |
