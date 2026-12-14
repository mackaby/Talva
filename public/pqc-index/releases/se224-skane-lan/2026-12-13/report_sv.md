# Postkvantskydd i Skåne län (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Skåne län (`SE224`, `se224-skane-lan`)
- **Release ID:** `se224-skane-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:45:17Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se224-skane-lan/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Skåne län. 153 av 246 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 62,2 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 157 av 479 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **58,0 %** med hybrid ML-KEM / **42,0 %** utan hybrid ML-KEM. Observerat i urvalet: 278 med hybrid ML-KEM, 175 klassisk TLS 1.3 (36,5 %), 26 äldre TLS ≤ 1.2 (5,4 %) av 479 nåbara hemsidor (500 i urvalet, 21 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **37,8 %** med hybrid ML-KEM / **62,2 %** utan hybrid ML-KEM. Observerat i urvalet: 93 med hybrid ML-KEM, 98 klassisk TLS 1.3 (39,8 %), 55 äldre TLS ≤ 1.2 (22,4 %) av 246 nåbara egenhostade digitala tjänster hos 157 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +20,2 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 479 | 58,0 % (278) | 36,5 % (175) | 5,4 % (26) | 42,0 % (201) |
| Digitala tjänster (egenhostade subdomäner) | 246 | 37,8 % (93) | 39,8 % (98) | 22,4 % (55) | 62,2 % (153) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 42,0 % utan hybrid ML-KEM (95% CI: 38,2 % – 45,8 %, ±3.8 pp) / 58,0 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 62,2 % utan hybrid ML-KEM (95% CI: 55,4 % – 69,0 %, ±6.8 pp) / 37,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 61,8 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 18 | 38,9 % (7) | 33,3 % (6) | 27,8 % (5) | 61,1 % (11) |
| Portaler & e-tjänster | 40 | 30,0 % (12) | 37,5 % (15) | 32,5 % (13) | 70,0 % (28) |
| API:er & applikationer | 40 | 57,5 % (23) | 30,0 % (12) | 12,5 % (5) | 42,5 % (17) |
| VPN & fjärråtkomst | 37 | 24,3 % (9) | 37,8 % (14) | 37,8 % (14) | 75,7 % (28) |
| Webbmejl & Exchange | 111 | 37,8 % (42) | 45,9 % (51) | 16,2 % (18) | 62,2 % (69) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 21 | 76,2 % (16) | 14,3 % (3) | 9,5 % (2) | 23,8 % (5) |
| Storbolag / enterprise (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Små & medelstora företag (SMF) (Hemsidor) | 419 | 58,0 % (243) | 37,2 % (156) | 4,8 % (20) | 42,0 % (176) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 216 | 38,0 % (82) | 39,4 % (85) | 22,7 % (49) | 62,0 % (134) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 39 | 48,7 % (19) | 41,0 % (16) | 10,3 % (4) | 51,3 % (20) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 17 | 23,5 % (4) | 47,1 % (8) | 29,4 % (5) | 76,5 % (13) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 19 | 47,4 % (9) | 36,8 % (7) | 15,8 % (3) | 52,6 % (10) |
| Offentlig sektor & kommuner (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Sjukvård & life science (Hemsidor) | 39 | 51,3 % (20) | 46,2 % (18) | 2,6 % (1) | 48,7 % (19) |
| Sjukvård & life science (Digitala tjänster) | 24 | 29,2 % (7) | 62,5 % (15) | 8,3 % (2) | 70,8 % (17) |
| Teknik, industri & övriga branscher (Hemsidor) | 387 | 60,5 % (234) | 34,6 % (134) | 4,9 % (19) | 39,5 % (153) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 198 | 38,9 % (77) | 37,4 % (74) | 23,7 % (47) | 61,1 % (121) |
| Utbildning & forskning (Hemsidor) | 20 | 50,0 % (10) | 45,0 % (9) | 5,0 % (1) | 50,0 % (10) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 slumpvis utvalda av 1 894 huvudkontorsverifierade organisationer (500 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `803705ee567655738242b9b2`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (157 av 479 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (45,1 %, 111 av 246). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 37,8 % med hybrid ML-KEM (16,2 % äldre TLS ≤ 1.2), medan övriga 135 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 37,8 % med hybrid ML-KEM (27,4 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Skåne län — 2026-12-13.
- https://talva.dev/pqc-index/se224-skane-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
