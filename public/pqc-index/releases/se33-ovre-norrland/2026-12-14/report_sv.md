# Postkvantskydd i Övre Norrland (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Övre Norrland (`SE33`, `se33-ovre-norrland`)
- **Release ID:** `se33-ovre-norrland/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:31Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se33-ovre-norrland/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Övre Norrland. 125 av 197 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 63,6 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 110 av 282 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **62,0 %** med hybrid ML-KEM / **38,0 %** utan hybrid ML-KEM. Observerat i urvalet: 175 med hybrid ML-KEM, 94 klassisk TLS 1.3 (33,4 %), 13 äldre TLS ≤ 1.2 (4,6 %) av 282 nåbara hemsidor (289 i urvalet, 7 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **36,4 %** med hybrid ML-KEM / **63,6 %** utan hybrid ML-KEM. Observerat i urvalet: 72 med hybrid ML-KEM, 89 klassisk TLS 1.3 (45,2 %), 36 äldre TLS ≤ 1.2 (18,4 %) av 197 nåbara egenhostade digitala tjänster hos 110 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +25,6 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 282 | 62,0 % (175) | 33,4 % (94) | 4,6 % (13) | 38,0 % (107) |
| Digitala tjänster (egenhostade subdomäner) | 197 | 36,4 % (72) | 45,2 % (89) | 18,4 % (36) | 63,6 % (125) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 38,0 % utan hybrid ML-KEM (95% CI: 34,8 % – 41,2 %, ±3.2 pp) / 62,0 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 63,6 % utan hybrid ML-KEM (95% CI: 58,8 % – 68,4 %, ±4.8 pp) / 36,4 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 54,3 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 16 | 25,0 % (4) | 50,0 % (8) | 25,0 % (4) | 75,0 % (12) |
| Portaler & e-tjänster | 54 | 46,3 % (25) | 37,0 % (20) | 16,7 % (9) | 53,7 % (29) |
| API:er & applikationer | 21 | 52,4 % (11) | 38,1 % (8) | 9,5 % (2) | 47,6 % (10) |
| VPN & fjärråtkomst | 47 | 27,7 % (13) | 46,8 % (22) | 25,5 % (12) | 72,3 % (34) |
| Webbmejl & Exchange | 59 | 32,2 % (19) | 52,5 % (31) | 15,3 % (9) | 67,8 % (40) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 243 | 63,0 % (153) | 32,5 % (79) | 4,5 % (11) | 37,0 % (90) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 142 | 43,0 % (61) | 38,7 % (55) | 18,3 % (26) | 57,0 % (81) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 31 | 61,3 % (19) | 35,5 % (11) | 3,2 % (1) | 38,7 % (12) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 50 | 18,0 % (9) | 66,0 % (33) | 16,0 % (8) | 82,0 % (41) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 18 | 50,0 % (9) | 50,0 % (9) | 0,0 % (0) | 50,0 % (9) |
| Offentlig sektor & kommuner (Digitala tjänster) | 38 | 18,4 % (7) | 63,2 % (24) | 18,4 % (7) | 81,6 % (31) |
| Sjukvård & life science (Hemsidor) | 17 | 47,1 % (8) | 35,3 % (6) | 17,6 % (3) | 52,9 % (9) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 228 | 62,7 % (143) | 33,3 % (76) | 3,9 % (9) | 37,3 % (85) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 133 | 43,6 % (58) | 39,8 % (53) | 16,5 % (22) | 56,4 % (75) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 289 slumpvis utvalda av 417 huvudkontorsverifierade organisationer (289 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `7c8fc408c1bb80be7ba0f73b`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (176 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (21 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 289):** Microsoft 365: 73,4 % (212) · Google Workspace: 9,7 % (28) · Other Third-Party MX: 6,2 % (18) · No MX: 4,8 % (14) · Nordic/Managed Webhost: 4,2 % (12) · Self-Hosted Domain MX: 1,4 % (4) · Cloud Email Security Gateway: 0,3 % (1).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (110 av 282 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (29,9 %, 59 av 197). Jämförelse: *Webbmejl & Exchange* har 32,2 % med hybrid ML-KEM (15,3 % äldre TLS ≤ 1.2), medan övriga 138 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 38,4 % med hybrid ML-KEM (19,6 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Övre Norrland — 2026-12-14.
- https://talva.dev/pqc-index/se33-ovre-norrland/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
