# Postkvantskydd i Västsverige (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Västsverige (`SE23`, `se23-vastsverige`)
- **Release ID:** `se23-vastsverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:38Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se23-vastsverige/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Västsverige. 245 av 372 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 64,5 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 224 av 652 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **61,8 %** med hybrid ML-KEM / **38,2 %** utan hybrid ML-KEM. Observerat i urvalet: 400 med hybrid ML-KEM, 223 klassisk TLS 1.3 (33,9 %), 29 äldre TLS ≤ 1.2 (4,4 %) av 652 nåbara hemsidor (669 i urvalet, 17 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **35,5 %** med hybrid ML-KEM / **64,5 %** utan hybrid ML-KEM. Observerat i urvalet: 127 med hybrid ML-KEM, 176 klassisk TLS 1.3 (46,6 %), 69 äldre TLS ≤ 1.2 (17,9 %) av 372 nåbara egenhostade digitala tjänster hos 224 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +26,3 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 652 | 61,8 % (400) | 33,9 % (223) | 4,4 % (29) | 38,2 % (252) |
| Digitala tjänster (egenhostade subdomäner) | 372 | 35,5 % (127) | 46,6 % (176) | 17,9 % (69) | 64,5 % (245) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 38,2 % utan hybrid ML-KEM (95% CI: 35,0 % – 41,4 %, ±3.2 pp) / 61,8 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 64,5 % utan hybrid ML-KEM (95% CI: 59,1 % – 69,9 %, ±5.4 pp) / 35,5 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 62,8 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 24 | 37,5 % (9) | 41,7 % (10) | 20,8 % (5) | 62,5 % (15) |
| Portaler & e-tjänster | 51 | 27,5 % (14) | 45,1 % (23) | 27,5 % (14) | 72,5 % (37) |
| API:er & applikationer | 56 | 44,6 % (25) | 42,9 % (24) | 12,5 % (7) | 55,4 % (31) |
| VPN & fjärråtkomst | 67 | 6,0 % (4) | 58,2 % (39) | 35,8 % (24) | 94,0 % (63) |
| Webbmejl & Exchange | 174 | 43,1 % (75) | 46,0 % (80) | 10,9 % (19) | 56,9 % (99) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 30 | 53,3 % (16) | 36,7 % (11) | 10,0 % (3) | 46,7 % (14) |
| Storbolag / enterprise (Digitala tjänster) | 23 | 21,7 % (5) | 56,5 % (13) | 21,7 % (5) | 78,3 % (18) |
| Små & medelstora företag (SMF) (Hemsidor) | 563 | 62,3 % (351) | 33,6 % (189) | 4,1 % (23) | 37,7 % (212) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 301 | 35,5 % (107) | 47,8 % (144) | 16,6 % (50) | 64,5 % (194) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 59 | 55,9 % (33) | 39,0 % (23) | 5,1 % (3) | 44,1 % (26) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 48 | 31,3 % (15) | 39,6 % (19) | 29,2 % (14) | 68,8 % (33) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 31 | 54,8 % (17) | 38,7 % (12) | 6,5 % (2) | 45,2 % (14) |
| Offentlig sektor & kommuner (Digitala tjänster) | 30 | 30,0 % (9) | 26,7 % (8) | 43,3 % (13) | 70,0 % (21) |
| Sjukvård & life science (Hemsidor) | 30 | 63,3 % (19) | 36,7 % (11) | 0,0 % (0) | 36,7 % (11) |
| Sjukvård & life science (Digitala tjänster) | 15 | 53,3 % (8) | 46,7 % (7) | 0,0 % (0) | 46,7 % (7) |
| Bank, finans & försäkring (Hemsidor) | 20 | 50,0 % (10) | 45,0 % (9) | 5,0 % (1) | 50,0 % (10) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 543 | 62,2 % (338) | 33,1 % (180) | 4,6 % (25) | 37,8 % (205) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 305 | 33,8 % (103) | 48,5 % (148) | 17,7 % (54) | 66,2 % (202) |
| Utbildning & forskning (Hemsidor) | 28 | 57,1 % (16) | 39,3 % (11) | 3,6 % (1) | 42,9 % (12) |
| Utbildning & forskning (Digitala tjänster) | 18 | 33,3 % (6) | 61,1 % (11) | 5,6 % (1) | 66,7 % (12) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 669 slumpvis utvalda av 1 991 huvudkontorsverifierade organisationer (669 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerad delgrupp/tjänsterad i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `358adba20314dffa5f1fa2e7`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (224 av 652 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (46,8 %, 174 av 372). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 43,1 % med hybrid ML-KEM (10,9 % äldre TLS ≤ 1.2), medan övriga 198 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 26,3 % med hybrid ML-KEM (25,3 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Västsverige — 2026-12-13.
- https://talva.dev/pqc-index/se23-vastsverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
