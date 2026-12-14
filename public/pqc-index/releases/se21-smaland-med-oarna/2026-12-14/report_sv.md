# Postkvantskydd i Småland med öarna (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Småland med öarna (`SE21`, `se21-smaland-med-oarna`)
- **Release ID:** `se21-smaland-med-oarna/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:23Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Småland med öarna. 224 av 368 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 60,7 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 196 av 493 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **58,5 %** med hybrid ML-KEM / **41,5 %** utan hybrid ML-KEM. Observerat i urvalet: 288 med hybrid ML-KEM, 171 klassisk TLS 1.3 (34,6 %), 34 äldre TLS ≤ 1.2 (6,9 %) av 493 nåbara hemsidor (507 i urvalet, 14 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **39,3 %** med hybrid ML-KEM / **60,7 %** utan hybrid ML-KEM. Observerat i urvalet: 144 med hybrid ML-KEM, 139 klassisk TLS 1.3 (37,7 %), 85 äldre TLS ≤ 1.2 (23,0 %) av 368 nåbara egenhostade digitala tjänster hos 196 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +19,2 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 493 | 58,5 % (288) | 34,6 % (171) | 6,9 % (34) | 41,5 % (205) |
| Digitala tjänster (egenhostade subdomäner) | 368 | 39,3 % (144) | 37,7 % (139) | 23,0 % (85) | 60,7 % (224) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 41,5 % utan hybrid ML-KEM (95% CI: 39,1 % – 43,9 %, ±2.4 pp) / 58,5 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 60,7 % utan hybrid ML-KEM (95% CI: 57,4 % – 64,0 %, ±3.3 pp) / 39,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 49,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 30 | 36,7 % (11) | 33,3 % (10) | 30,0 % (9) | 63,3 % (19) |
| Portaler & e-tjänster | 100 | 33,0 % (33) | 36,0 % (36) | 31,0 % (31) | 67,0 % (67) |
| API:er & applikationer | 50 | 46,0 % (23) | 44,0 % (22) | 10,0 % (5) | 54,0 % (27) |
| VPN & fjärråtkomst | 81 | 34,6 % (28) | 35,8 % (29) | 29,6 % (24) | 65,4 % (53) |
| Webbmejl & Exchange | 107 | 45,8 % (49) | 39,3 % (42) | 15,0 % (16) | 54,2 % (58) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 15 | 73,3 % (11) | 13,3 % (2) | 13,3 % (2) | 26,7 % (4) |
| Storbolag / enterprise (Digitala tjänster) | 20 | 65,0 % (13) | 35,0 % (7) | 0,0 % (0) | 35,0 % (7) |
| Små & medelstora företag (SMF) (Hemsidor) | 431 | 58,0 % (250) | 36,0 % (155) | 6,0 % (26) | 42,0 % (181) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 270 | 43,7 % (118) | 38,1 % (103) | 18,1 % (49) | 56,3 % (152) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 47 | 57,4 % (27) | 29,8 % (14) | 12,8 % (6) | 42,6 % (20) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 78 | 16,7 % (13) | 37,2 % (29) | 46,2 % (36) | 83,3 % (65) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 31 | 51,6 % (16) | 29,0 % (9) | 19,4 % (6) | 48,4 % (15) |
| Offentlig sektor & kommuner (Digitala tjänster) | 70 | 15,7 % (11) | 32,9 % (23) | 51,4 % (36) | 84,3 % (59) |
| Sjukvård & life science (Hemsidor) | 24 | 54,2 % (13) | 41,7 % (10) | 4,2 % (1) | 45,8 % (11) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 415 | 58,3 % (242) | 35,2 % (146) | 6,5 % (27) | 41,7 % (173) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 281 | 45,2 % (127) | 38,1 % (107) | 16,7 % (47) | 54,8 % (154) |
| Utbildning & forskning (Hemsidor) | 16 | 68,8 % (11) | 31,3 % (5) | 0,0 % (0) | 31,3 % (5) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 507 slumpvis utvalda av 733 huvudkontorsverifierade organisationer (507 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `e1faa6b43af040de3f840561`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (330 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (38 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 507):** Microsoft 365: 74,6 % (378) · Other Third-Party MX: 8,3 % (42) · No MX: 4,9 % (25) · Nordic/Managed Webhost: 4,5 % (23) · Google Workspace: 4,1 % (21) · Cloud Email Security Gateway: 2,0 % (10) · Self-Hosted Domain MX: 1,6 % (8).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (196 av 493 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (29,1 %, 107 av 368). Jämförelse: *Webbmejl & Exchange* har 45,8 % med hybrid ML-KEM (15,0 % äldre TLS ≤ 1.2), medan övriga 261 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 36,4 % med hybrid ML-KEM (26,4 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Småland med öarna — 2026-12-14.
- https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
