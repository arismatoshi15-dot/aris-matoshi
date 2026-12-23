# MODULI 2 — DIZAJNIMI

## 2.1 Palët e interesit
- Vizitori/turisti: kërkon informacion të shpejtë për vende.
- Administruesi i përmbajtjes: shton dhe përditëson destinacione.
- Pronari i projektit: siguron saktësinë dhe mirëmbajtjen.
- Mësimdhënësi: vlerëson dokumentimin, funksionet dhe cilësinë.

## 2.2 Kërkesat funksionale
1. Sistemi shfaq listën e destinacioneve.
2. Përdoruesi kërkon sipas emrit ose përshkrimit.
3. Përdoruesi filtron sipas rajonit.
4. Përdoruesi filtron sipas llojit.
5. Përdoruesi shënon dhe heq të preferuarat.
6. Përdoruesi shton, ndryshon dhe fshin destinacione.

## 2.3 Kërkesat jofunksionale
1. Ndërfaqja përshtatet me telefon, tablet dhe kompjuter.
2. Tekstet janë në gjuhën shqipe dhe ndërfaqja është e kuptueshme.
3. Fushat kryesore kanë etiketa dhe validim; ndërfaqja përdor kontrast të lexueshëm.

## 2.4 User stories
- Si turist, dua të shoh destinacionet, që të zgjedh një vend për vizitë.
- Si vizitor, dua të kërkoj sipas emrit, që ta gjej shpejt një vend.
- Si vizitor, dua të filtroj sipas rajonit, që të gjej vende afër zonës që më intereson.
- Si përdorues, dua të ruaj të preferuarat, që t'i gjej përsëri.
- Si administrues, dua të shtoj, ndryshoj dhe fshij destinacione, që lista të jetë e përditësuar.

## 2.5 Skica e ndërfaqes (wireframe)
```text
+----------------------------------------------------------+
| EK Explore Kosovo       Ballina  Destinacionet  Rreth     |
+----------------------------------------------------------+
| HERO: Zbulo bukurinë e Kosovës       [Eksploro]           |
+----------------------------------------------------------+
| Përshkrimi i projektit                                     |
| [Numri i vendeve] [Rajone] [Të preferuara]                 |
+----------------------------------------------------------+
| Destinacionet                                              |
| [Kërko...] [Rajoni v] [Lloji v] [Vetëm të preferuarat]     |
| [Kartela 1]       [Kartela 2]       [Kartela 3]             |
+----------------------------------------------------------+
| Shto destinacion: [Emri] [Rajoni] [Lloji] [Përshkrimi]     |
| [Ruaj]                                                     |
+----------------------------------------------------------+
| Footer                                                     |
+----------------------------------------------------------+
```

## 2.6 Entitetet, atributet dhe rregullat
| Entiteti | Atributet kryesore | Rregulla |
|---|---|---|
| Region | region_id, name | Emri unik dhe i detyrueshëm |
| Category | category_id, name | Emri unik dhe i detyrueshëm |
| User | user_id, display_name, email | Email unik |
| Destination | destination_id, region_id, category_id, name, description | Emri/përshkrimi detyrues; FK valide |
| Favorite | user_id, destination_id | Çelës i përbërë; nuk përsëritet i njëjti çift |

## 2.7 Matrica CRUD
| Entiteti | Create | Read | Update | Delete |
|---|---|---|---|---|
| Destinacioni | Formulari | Kartelat | Butoni Ndrysho | Butoni Fshij |
| Preferuarat | Shëno si të preferuar | Filtri i preferuarave | Ndrysho statusin | Hiq statusin |
| Rajoni/kategoria | Seed SQL | Filtrat | Përmes SQL | Përmes SQL |

## 2.8 ERD
Diagrami është në `erd.mmd`. Lidhjet:
- Region 1:N Destination.
- Category 1:N Destination.
- User N:M Destination përmes Favorite.

## 2.9 Normalizimi deri në 3NF
- **1NF:** çdo fushë përmban një vlerë atomike; nuk ruhen lista rajonesh brenda një fushe.
- **2NF:** te tabela Favorite, çelësi i përbërë është (user_id, destination_id); atributet varen nga i gjithë çelësi.
- **3NF:** emrat e rajoneve dhe kategorive ruhen në tabela të veçanta; te Destinations ruhen vetëm çelësat e huaj. Kjo shmang përsëritjen dhe anomalitë e përditësimit.
- Pa normalizim, ndryshimi i emrit të rajonit në shumë rreshta mund të krijojë mospërputhje; fshirja e destinacionit të fundit mund të humbë edhe informacionin e rajonit.

## 2.10 Skema dhe të dhënat testuese
- Skema: `database/schema.sql`
- Të dhënat fillestare: `database/seed.sql`
- Futjet e pavlefshme: `database/invalid_tests.sql`
