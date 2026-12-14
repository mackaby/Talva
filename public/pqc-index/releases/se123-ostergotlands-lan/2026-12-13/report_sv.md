# Postkvantskydd i Östergötlands län (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Östergötlands län (`SE123`, `se123-ostergotlands-lan`)
- **Release ID:** `se123-ostergotlands-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:26Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se123-ostergotlands-lan/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Östergötlands län. 122 av 181 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 67,4 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 100 av 335 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **59,7 %** med hybrid ML-KEM / **40,3 %** utan hybrid ML-KEM. Observerat i urvalet: 200 med hybrid ML-KEM, 123 klassisk TLS 1.3 (36,7 %), 12 äldre TLS ≤ 1.2 (3,6 %) av 335 nåbara hemsidor (342 i urvalet, 7 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **32,6 %** med hybrid ML-KEM / **67,4 %** utan hybrid ML-KEM. Observerat i urvalet: 59 med hybrid ML-KEM, 88 klassisk TLS 1.3 (48,6 %), 34 äldre TLS ≤ 1.2 (18,8 %) av 181 nåbara egenhostade digitala tjänster hos 100 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +27,1 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 335 | 59,7 % (200) | 36,7 % (123) | 3,6 % (12) | 40,3 % (135) |
| Digitala tjänster (egenhostade subdomäner) | 181 | 32,6 % (59) | 48,6 % (88) | 18,8 % (34) | 67,4 % (122) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 40,3 % utan hybrid ML-KEM (95% CI: 37,4 % – 43,2 %, ±2.9 pp) / 59,7 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 67,4 % utan hybrid ML-KEM (95% CI: 62,6 % – 72,2 %, ±4.8 pp) / 32,6 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 60,0 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 25 | 48,0 % (12) | 28,0 % (7) | 24,0 % (6) | 52,0 % (13) |
| Portaler & e-tjänster | 30 | 26,7 % (8) | 50,0 % (15) | 23,3 % (7) | 73,3 % (22) |
| API:er & applikationer | 31 | 41,9 % (13) | 35,5 % (11) | 22,6 % (7) | 58,1 % (18) |
| VPN & fjärråtkomst | 29 | 13,8 % (4) | 44,8 % (13) | 41,4 % (12) | 86,2 % (25) |
| Webbmejl & Exchange | 66 | 33,3 % (22) | 63,6 % (42) | 3,0 % (2) | 66,7 % (44) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 297 | 58,9 % (175) | 37,4 % (111) | 3,7 % (11) | 41,1 % (122) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 140 | 32,9 % (46) | 50,7 % (71) | 16,4 % (23) | 67,1 % (94) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 27 | 66,7 % (18) | 29,6 % (8) | 3,7 % (1) | 33,3 % (9) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 26 | 34,6 % (9) | 38,5 % (10) | 26,9 % (7) | 65,4 % (17) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Sjukvård & life science (Hemsidor) | 21 | 47,6 % (10) | 47,6 % (10) | 4,8 % (1) | 52,4 % (11) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 284 | 59,5 % (169) | 37,0 % (105) | 3,5 % (10) | 40,5 % (115) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 142 | 31,0 % (44) | 52,8 % (75) | 16,2 % (23) | 69,0 % (98) |
| Utbildning & forskning (Hemsidor) | 15 | 80,0 % (12) | 20,0 % (3) | 0,0 % (0) | 20,0 % (3) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 342 slumpvis utvalda av 491 huvudkontorsverifierade organisationer (342 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (5 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `2c99949485cf63a2b2b93aac`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (100 av 335 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (36,5 %, 66 av 181). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 33,3 % med hybrid ML-KEM (3,0 % äldre TLS ≤ 1.2), medan övriga 115 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 32,2 % med hybrid ML-KEM (27,8 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Östergötlands län — 2026-12-13.
- https://talva.dev/pqc-index/se123-ostergotlands-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
