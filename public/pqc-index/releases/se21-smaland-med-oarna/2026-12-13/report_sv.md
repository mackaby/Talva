# Postkvantskydd i Småland med öarna (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Småland med öarna (`SE21`, `se21-smaland-med-oarna`)
- **Release ID:** `se21-smaland-med-oarna/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:34Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Småland med öarna. 203 av 296 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 68,5 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 182 av 492 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **56,1 %** med hybrid ML-KEM / **43,9 %** utan hybrid ML-KEM. Observerat i urvalet: 276 med hybrid ML-KEM, 187 klassisk TLS 1.3 (38,0 %), 29 äldre TLS ≤ 1.2 (5,9 %) av 492 nåbara hemsidor (507 i urvalet, 15 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **31,5 %** med hybrid ML-KEM / **68,5 %** utan hybrid ML-KEM. Observerat i urvalet: 93 med hybrid ML-KEM, 126 klassisk TLS 1.3 (42,4 %), 77 äldre TLS ≤ 1.2 (26,0 %) av 296 nåbara egenhostade digitala tjänster hos 182 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +24,6 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 492 | 56,1 % (276) | 38,0 % (187) | 5,9 % (29) | 43,9 % (216) |
| Digitala tjänster (egenhostade subdomäner) | 296 | 31,5 % (93) | 42,4 % (126) | 26,0 % (77) | 68,5 % (203) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 43,9 % utan hybrid ML-KEM (95% CI: 41,5 % – 46,3 %, ±2.4 pp) / 56,1 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 68,5 % utan hybrid ML-KEM (95% CI: 64,9 % – 72,1 %, ±3.6 pp) / 31,5 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 63,8 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 23 | 21,7 % (5) | 39,1 % (9) | 39,1 % (9) | 78,3 % (18) |
| Portaler & e-tjänster | 62 | 22,6 % (14) | 38,7 % (24) | 38,7 % (24) | 77,4 % (48) |
| API:er & applikationer | 41 | 36,6 % (15) | 39,0 % (16) | 24,4 % (10) | 63,4 % (26) |
| VPN & fjärråtkomst | 74 | 31,1 % (23) | 41,9 % (31) | 27,0 % (20) | 68,9 % (51) |
| Webbmejl & Exchange | 96 | 37,5 % (36) | 47,9 % (46) | 14,6 % (14) | 62,5 % (60) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 15 | 60,0 % (9) | 33,3 % (5) | 6,7 % (1) | 40,0 % (6) |
| Storbolag / enterprise (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Små & medelstora företag (SMF) (Hemsidor) | 431 | 56,1 % (242) | 38,3 % (165) | 5,6 % (24) | 43,9 % (189) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 235 | 34,5 % (81) | 44,7 % (105) | 20,9 % (49) | 65,5 % (154) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 46 | 54,3 % (25) | 37,0 % (17) | 8,7 % (4) | 45,7 % (21) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 51 | 11,8 % (6) | 33,3 % (17) | 54,9 % (28) | 88,2 % (45) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 34 | 50,0 % (17) | 38,2 % (13) | 11,8 % (4) | 50,0 % (17) |
| Offentlig sektor & kommuner (Digitala tjänster) | 48 | 10,4 % (5) | 35,4 % (17) | 54,2 % (26) | 89,6 % (43) |
| Sjukvård & life science (Hemsidor) | 23 | 47,8 % (11) | 47,8 % (11) | 4,3 % (1) | 52,2 % (12) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 416 | 56,5 % (235) | 37,7 % (157) | 5,8 % (24) | 43,5 % (181) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 242 | 35,5 % (86) | 44,6 % (108) | 19,8 % (48) | 64,5 % (156) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 507 slumpvis utvalda av 733 huvudkontorsverifierade organisationer (507 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `a7f4eccbd89b03b8a46eaa7c`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (182 av 492 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (32,4 %, 96 av 296). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 37,5 % med hybrid ML-KEM (14,6 % äldre TLS ≤ 1.2), medan övriga 200 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 28,5 % med hybrid ML-KEM (31,5 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Småland med öarna — 2026-12-13.
- https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
