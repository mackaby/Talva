# Postkvantskydd i Östra Mellansverige (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Östra Mellansverige (`SE12`, `se12-ostra-mellansverige`)
- **Release ID:** `se12-ostra-mellansverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:34Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Östra Mellansverige. 344 av 522 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 66,0 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 314 av 1 005 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **56,9 %** med hybrid ML-KEM / **43,1 %** utan hybrid ML-KEM. Observerat i urvalet: 572 med hybrid ML-KEM, 370 klassisk TLS 1.3 (36,8 %), 63 äldre TLS ≤ 1.2 (6,3 %) av 1 005 nåbara hemsidor (1 032 i urvalet, 27 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **34,0 %** med hybrid ML-KEM / **66,0 %** utan hybrid ML-KEM. Observerat i urvalet: 178 med hybrid ML-KEM, 254 klassisk TLS 1.3 (48,7 %), 90 äldre TLS ≤ 1.2 (17,3 %) av 522 nåbara egenhostade digitala tjänster hos 314 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +22,9 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 005 | 56,9 % (572) | 36,8 % (370) | 6,3 % (63) | 43,1 % (433) |
| Digitala tjänster (egenhostade subdomäner) | 522 | 34,0 % (178) | 48,7 % (254) | 17,3 % (90) | 66,0 % (344) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 43,1 % utan hybrid ML-KEM (95% CI: 41,4 % – 44,8 %, ±1.7 pp) / 56,9 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 66,0 % utan hybrid ML-KEM (95% CI: 63,2 % – 68,8 %, ±2.8 pp) / 34,0 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 61,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 49 | 49,0 % (24) | 28,6 % (14) | 22,4 % (11) | 51,0 % (25) |
| Portaler & e-tjänster | 81 | 25,9 % (21) | 48,1 % (39) | 25,9 % (21) | 74,1 % (60) |
| API:er & applikationer | 81 | 38,3 % (31) | 44,4 % (36) | 17,3 % (14) | 61,7 % (50) |
| VPN & fjärråtkomst | 81 | 14,8 % (12) | 51,9 % (42) | 33,3 % (27) | 85,2 % (69) |
| Webbmejl & Exchange | 230 | 39,1 % (90) | 53,5 % (123) | 7,4 % (17) | 60,9 % (140) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 23 | 47,8 % (11) | 34,8 % (8) | 17,4 % (4) | 52,2 % (12) |
| Storbolag / enterprise (Digitala tjänster) | 22 | 18,2 % (4) | 59,1 % (13) | 22,7 % (5) | 81,8 % (18) |
| Små & medelstora företag (SMF) (Hemsidor) | 883 | 56,5 % (499) | 37,3 % (329) | 6,2 % (55) | 43,5 % (384) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 410 | 36,6 % (150) | 49,3 % (202) | 14,1 % (58) | 63,4 % (260) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 99 | 62,6 % (62) | 33,3 % (33) | 4,0 % (4) | 37,4 % (37) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 90 | 26,7 % (24) | 43,3 % (39) | 30,0 % (27) | 73,3 % (66) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 53 | 67,9 % (36) | 28,3 % (15) | 3,8 % (2) | 32,1 % (17) |
| Offentlig sektor & kommuner (Digitala tjänster) | 64 | 20,3 % (13) | 39,1 % (25) | 40,6 % (26) | 79,7 % (51) |
| Sjukvård & life science (Hemsidor) | 63 | 42,9 % (27) | 52,4 % (33) | 4,8 % (3) | 57,1 % (36) |
| Sjukvård & life science (Digitala tjänster) | 26 | 42,3 % (11) | 38,5 % (10) | 19,2 % (5) | 57,7 % (15) |
| Bank, finans & försäkring (Hemsidor) | 17 | 70,6 % (12) | 23,5 % (4) | 5,9 % (1) | 29,4 % (5) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 826 | 57,0 % (471) | 36,3 % (300) | 6,7 % (55) | 43,0 % (355) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 399 | 35,1 % (140) | 51,1 % (204) | 13,8 % (55) | 64,9 % (259) |
| Utbildning & forskning (Hemsidor) | 46 | 56,5 % (26) | 39,1 % (18) | 4,3 % (2) | 43,5 % (20) |
| Utbildning & forskning (Digitala tjänster) | 26 | 42,3 % (11) | 53,8 % (14) | 3,8 % (1) | 57,7 % (15) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 032 slumpvis utvalda av 1 483 huvudkontorsverifierade organisationer (1 032 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerad delgrupp/tjänsterad i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `0ba3891d7ea226ed554676a1`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (314 av 1 005 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (44,1 %, 230 av 522). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 39,1 % med hybrid ML-KEM (7,4 % äldre TLS ≤ 1.2), medan övriga 292 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 30,1 % med hybrid ML-KEM (25,0 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Östra Mellansverige — 2026-12-13.
- https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
