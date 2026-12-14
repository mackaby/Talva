# Postkvantskydd i Västra Götalands län (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Västra Götalands län (`SE232`, `se232-vastra-gotalands-lan`)
- **Release ID:** `se232-vastra-gotalands-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:38Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Västra Götalands län. 175 av 277 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 63,2 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 172 av 489 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **62,2 %** med hybrid ML-KEM / **37,8 %** utan hybrid ML-KEM. Observerat i urvalet: 304 med hybrid ML-KEM, 164 klassisk TLS 1.3 (33,5 %), 21 äldre TLS ≤ 1.2 (4,3 %) av 489 nåbara hemsidor (500 i urvalet, 11 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **36,8 %** med hybrid ML-KEM / **63,2 %** utan hybrid ML-KEM. Observerat i urvalet: 102 med hybrid ML-KEM, 127 klassisk TLS 1.3 (45,8 %), 48 äldre TLS ≤ 1.2 (17,3 %) av 277 nåbara egenhostade digitala tjänster hos 172 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +25,4 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 489 | 62,2 % (304) | 33,5 % (164) | 4,3 % (21) | 37,8 % (185) |
| Digitala tjänster (egenhostade subdomäner) | 277 | 36,8 % (102) | 45,8 % (127) | 17,3 % (48) | 63,2 % (175) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 37,8 % utan hybrid ML-KEM (95% CI: 34,2 % – 41,4 %, ±3.6 pp) / 62,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 63,2 % utan hybrid ML-KEM (95% CI: 57,1 % – 69,3 %, ±6.1 pp) / 36,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 62,2 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 17 | 52,9 % (9) | 29,4 % (5) | 17,6 % (3) | 47,1 % (8) |
| Portaler & e-tjänster | 38 | 34,2 % (13) | 44,7 % (17) | 21,1 % (8) | 65,8 % (25) |
| API:er & applikationer | 43 | 48,8 % (21) | 39,5 % (17) | 11,6 % (5) | 51,2 % (22) |
| VPN & fjärråtkomst | 47 | 6,4 % (3) | 53,2 % (25) | 40,4 % (19) | 93,6 % (44) |
| Webbmejl & Exchange | 132 | 42,4 % (56) | 47,7 % (63) | 9,8 % (13) | 57,6 % (76) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 23 | 47,8 % (11) | 43,5 % (10) | 8,7 % (2) | 52,2 % (12) |
| Storbolag / enterprise (Digitala tjänster) | 17 | 23,5 % (4) | 58,8 % (10) | 17,6 % (3) | 76,5 % (13) |
| Små & medelstora företag (SMF) (Hemsidor) | 420 | 64,0 % (269) | 32,1 % (135) | 3,8 % (16) | 36,0 % (151) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 225 | 36,9 % (83) | 46,7 % (105) | 16,4 % (37) | 63,1 % (142) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 46 | 52,2 % (24) | 41,3 % (19) | 6,5 % (3) | 47,8 % (22) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 35 | 42,9 % (15) | 34,3 % (12) | 22,9 % (8) | 57,1 % (20) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 24 | 45,8 % (11) | 45,8 % (11) | 8,3 % (2) | 54,2 % (13) |
| Offentlig sektor & kommuner (Digitala tjänster) | 23 | 39,1 % (9) | 26,1 % (6) | 34,8 % (8) | 60,9 % (14) |
| Sjukvård & life science (Hemsidor) | 20 | 75,0 % (15) | 25,0 % (5) | 0,0 % (0) | 25,0 % (5) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 409 | 63,3 % (259) | 32,3 % (132) | 4,4 % (18) | 36,7 % (150) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 228 | 35,5 % (81) | 46,9 % (107) | 17,5 % (40) | 64,5 % (147) |
| Utbildning & forskning (Hemsidor) | 22 | 59,1 % (13) | 36,4 % (8) | 4,5 % (1) | 40,9 % (9) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 slumpvis utvalda av 1 748 huvudkontorsverifierade organisationer (500 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `c77435e72c4d51bd08f32628`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (172 av 489 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (47,7 %, 132 av 277). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 42,4 % med hybrid ML-KEM (9,8 % äldre TLS ≤ 1.2), medan övriga 145 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 31,7 % med hybrid ML-KEM (24,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Västra Götalands län — 2026-12-13.
- https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
