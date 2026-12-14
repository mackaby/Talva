# Postkvantskydd i Norra Mellansverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Norra Mellansverige (`SE31`, `se31-norra-mellansverige`)
- **Release ID:** `se31-norra-mellansverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:25Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Norra Mellansverige. 209 av 314 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 66,7 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 149 av 348 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **57,3 %** med hybrid ML-KEM / **42,7 %** utan hybrid ML-KEM. Observerat i urvalet: 199 med hybrid ML-KEM, 128 klassisk TLS 1.3 (36,7 %), 21 äldre TLS ≤ 1.2 (6,0 %) av 348 nåbara hemsidor (351 i urvalet, 3 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **33,3 %** med hybrid ML-KEM / **66,7 %** utan hybrid ML-KEM. Observerat i urvalet: 105 med hybrid ML-KEM, 142 klassisk TLS 1.3 (45,4 %), 67 äldre TLS ≤ 1.2 (21,3 %) av 314 nåbara egenhostade digitala tjänster hos 149 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +24,0 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 348 | 57,3 % (199) | 36,7 % (128) | 6,0 % (21) | 42,7 % (149) |
| Digitala tjänster (egenhostade subdomäner) | 314 | 33,3 % (105) | 45,4 % (142) | 21,3 % (67) | 66,7 % (209) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 42,7 % utan hybrid ML-KEM (95% CI: 39,9 % – 45,5 %, ±2.8 pp) / 57,3 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 66,7 % utan hybrid ML-KEM (95% CI: 63,3 % – 70,1 %, ±3.4 pp) / 33,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 50,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 26 | 30,8 % (8) | 42,3 % (11) | 26,9 % (7) | 69,2 % (18) |
| Portaler & e-tjänster | 90 | 34,4 % (31) | 34,4 % (31) | 31,1 % (28) | 65,6 % (59) |
| API:er & applikationer | 34 | 41,2 % (14) | 47,1 % (16) | 11,8 % (4) | 58,8 % (20) |
| VPN & fjärråtkomst | 64 | 18,8 % (12) | 64,1 % (41) | 17,2 % (11) | 81,3 % (52) |
| Webbmejl & Exchange | 100 | 40,0 % (40) | 43,0 % (43) | 17,0 % (17) | 60,0 % (60) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 291 | 55,0 % (160) | 38,5 % (112) | 6,5 % (19) | 45,0 % (131) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 200 | 36,5 % (73) | 46,0 % (92) | 17,5 % (35) | 63,5 % (127) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 48 | 66,7 % (32) | 29,2 % (14) | 4,2 % (2) | 33,3 % (16) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 98 | 28,6 % (28) | 39,8 % (39) | 31,6 % (31) | 71,4 % (70) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 33 | 66,7 % (22) | 30,3 % (10) | 3,0 % (1) | 33,3 % (11) |
| Offentlig sektor & kommuner (Digitala tjänster) | 78 | 17,9 % (14) | 46,2 % (36) | 35,9 % (28) | 82,1 % (64) |
| Sjukvård & life science (Hemsidor) | 19 | 63,2 % (12) | 31,6 % (6) | 5,3 % (1) | 36,8 % (7) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 273 | 55,7 % (152) | 38,8 % (106) | 5,5 % (15) | 44,3 % (121) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 206 | 33,5 % (69) | 49,0 % (101) | 17,5 % (36) | 66,5 % (137) |
| Utbildning & forskning (Hemsidor) | 15 | 66,7 % (10) | 26,7 % (4) | 6,7 % (1) | 33,3 % (5) |
| Utbildning & forskning (Digitala tjänster) | 20 | 70,0 % (14) | 15,0 % (3) | 15,0 % (3) | 30,0 % (6) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 351 slumpvis utvalda av 506 huvudkontorsverifierade organisationer (351 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `ecb1ce6f3603a8375eecd95a`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (274 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (40 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 351):** Microsoft 365: 74,1 % (260) · Other Third-Party MX: 8,3 % (29) · Google Workspace: 6,0 % (21) · Nordic/Managed Webhost: 4,8 % (17) · Self-Hosted Domain MX: 3,1 % (11) · No MX: 2,6 % (9) · Cloud Email Security Gateway: 1,1 % (4).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (149 av 348 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (31,8 %, 100 av 314). Jämförelse: *Webbmejl & Exchange* har 40,0 % med hybrid ML-KEM (17,0 % äldre TLS ≤ 1.2), medan övriga 214 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 30,4 % med hybrid ML-KEM (23,4 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Norra Mellansverige — 2026-12-14.
- https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
