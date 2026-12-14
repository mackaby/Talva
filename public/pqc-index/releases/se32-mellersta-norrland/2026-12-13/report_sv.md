# Postkvantskydd i Mellersta Norrland (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Mellersta Norrland (`SE32`, `se32-mellersta-norrland`)
- **Release ID:** `se32-mellersta-norrland/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:15:51Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Mellersta Norrland. 84 av 128 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 65,7 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 67 av 163 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **55,2 %** med hybrid ML-KEM / **44,8 %** utan hybrid ML-KEM. Observerat i urvalet: 90 med hybrid ML-KEM, 63 klassisk TLS 1.3 (38,7 %), 10 äldre TLS ≤ 1.2 (6,2 %) av 163 nåbara hemsidor (169 i urvalet, 6 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **34,3 %** med hybrid ML-KEM / **65,7 %** utan hybrid ML-KEM. Observerat i urvalet: 44 med hybrid ML-KEM, 57 klassisk TLS 1.3 (44,5 %), 27 äldre TLS ≤ 1.2 (21,1 %) av 128 nåbara egenhostade digitala tjänster hos 67 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +20,9 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 163 | 55,2 % (90) | 38,7 % (63) | 6,2 % (10) | 44,8 % (73) |
| Digitala tjänster (egenhostade subdomäner) | 128 | 34,3 % (44) | 44,5 % (57) | 21,1 % (27) | 65,7 % (84) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 44,8 % utan hybrid ML-KEM (95% CI: 40,5 % – 49,1 %, ±4.3 pp) / 55,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 65,7 % utan hybrid ML-KEM (95% CI: 60,1 % – 71,3 %, ±5.6 pp) / 34,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 55,2 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 18 | 38,9 % (7) | 44,4 % (8) | 16,7 % (3) | 61,1 % (11) |
| Portaler & e-tjänster | 30 | 13,3 % (4) | 63,3 % (19) | 23,3 % (7) | 86,7 % (26) |
| API:er & applikationer | 16 | 31,3 % (5) | 50,0 % (8) | 18,8 % (3) | 68,8 % (11) |
| VPN & fjärråtkomst | 22 | 27,3 % (6) | 50,0 % (11) | 22,7 % (5) | 72,7 % (16) |
| Webbmejl & Exchange | 42 | 52,4 % (22) | 26,2 % (11) | 21,4 % (9) | 47,6 % (20) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 135 | 57,0 % (77) | 37,0 % (50) | 5,9 % (8) | 43,0 % (58) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 85 | 38,8 % (33) | 44,7 % (38) | 16,5 % (14) | 61,2 % (52) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 26 | 46,2 % (12) | 46,2 % (12) | 7,7 % (2) | 53,8 % (14) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 40 | 25,0 % (10) | 45,0 % (18) | 30,0 % (12) | 75,0 % (30) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 15 | 33,3 % (5) | 53,3 % (8) | 13,3 % (2) | 66,7 % (10) |
| Offentlig sektor & kommuner (Digitala tjänster) | 28 | 10,7 % (3) | 53,6 % (15) | 35,7 % (10) | 89,3 % (25) |
| Teknik, industri & övriga branscher (Hemsidor) | 124 | 54,8 % (68) | 38,7 % (48) | 6,5 % (8) | 45,2 % (56) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 79 | 39,2 % (31) | 44,3 % (35) | 16,5 % (13) | 60,8 % (48) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 169 slumpvis utvalda av 244 huvudkontorsverifierade organisationer (169 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `96f68e79c31ae39094bacb86`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (67 av 163 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (32,8 %, 42 av 128). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 52,4 % med hybrid ML-KEM (21,4 % äldre TLS ≤ 1.2), medan övriga 86 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 25,6 % med hybrid ML-KEM (20,9 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Mellersta Norrland — 2026-12-13.
- https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
