# Postkvantskydd i Norra Mellansverige (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Norra Mellansverige (`SE31`, `se31-norra-mellansverige`)
- **Release ID:** `se31-norra-mellansverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:15:55Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Norra Mellansverige. 149 av 221 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 67,5 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 129 av 348 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **56,1 %** med hybrid ML-KEM / **43,9 %** utan hybrid ML-KEM. Observerat i urvalet: 195 med hybrid ML-KEM, 129 klassisk TLS 1.3 (37,0 %), 24 äldre TLS ≤ 1.2 (6,9 %) av 348 nåbara hemsidor (351 i urvalet, 3 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **32,5 %** med hybrid ML-KEM / **67,5 %** utan hybrid ML-KEM. Observerat i urvalet: 72 med hybrid ML-KEM, 97 klassisk TLS 1.3 (44,0 %), 52 äldre TLS ≤ 1.2 (23,5 %) av 221 nåbara egenhostade digitala tjänster hos 129 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +23,6 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 348 | 56,1 % (195) | 37,0 % (129) | 6,9 % (24) | 43,9 % (153) |
| Digitala tjänster (egenhostade subdomäner) | 221 | 32,5 % (72) | 44,0 % (97) | 23,5 % (52) | 67,5 % (149) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 43,9 % utan hybrid ML-KEM (95% CI: 41,0 % – 46,8 %, ±2.9 pp) / 56,1 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 67,5 % utan hybrid ML-KEM (95% CI: 63,4 % – 71,6 %, ±4.1 pp) / 32,5 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 60,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 45 | 26,7 % (12) | 37,8 % (17) | 35,6 % (16) | 73,3 % (33) |
| API:er & applikationer | 21 | 33,3 % (7) | 52,4 % (11) | 14,3 % (3) | 66,7 % (14) |
| VPN & fjärråtkomst | 56 | 17,9 % (10) | 57,1 % (32) | 25,0 % (14) | 82,1 % (46) |
| Webbmejl & Exchange | 90 | 44,4 % (40) | 38,9 % (35) | 16,7 % (15) | 55,6 % (50) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 291 | 54,3 % (158) | 38,5 % (112) | 7,2 % (21) | 45,7 % (133) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 155 | 36,8 % (57) | 45,8 % (71) | 17,4 % (27) | 63,2 % (98) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 47 | 63,8 % (30) | 29,8 % (14) | 6,4 % (3) | 36,2 % (17) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 53 | 20,8 % (11) | 37,7 % (20) | 41,5 % (22) | 79,2 % (42) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 30 | 70,0 % (21) | 26,7 % (8) | 3,3 % (1) | 30,0 % (9) |
| Offentlig sektor & kommuner (Digitala tjänster) | 42 | 16,7 % (7) | 40,5 % (17) | 42,9 % (18) | 83,3 % (35) |
| Sjukvård & life science (Hemsidor) | 18 | 44,4 % (8) | 44,4 % (8) | 11,1 % (2) | 55,6 % (10) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 275 | 55,3 % (152) | 38,2 % (105) | 6,5 % (18) | 44,7 % (123) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 162 | 35,8 % (58) | 46,9 % (76) | 17,3 % (28) | 64,2 % (104) |
| Utbildning & forskning (Hemsidor) | 17 | 52,9 % (9) | 35,3 % (6) | 11,8 % (2) | 47,1 % (8) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 351 slumpvis utvalda av 506 huvudkontorsverifierade organisationer (351 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (5 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `51e96316be0b14c4333b0f23`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (129 av 348 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (40,7 %, 90 av 221). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Norra Mellansverige — 2026-12-13.
- https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
