# Postkvantskydd i Sydsverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Sydsverige (`SE22`, `se22-sydsverige`)
- **Release ID:** `se22-sydsverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:22Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se22-sydsverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Sydsverige. 225 av 381 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 58,9 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 215 av 535 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **59,2 %** med hybrid ML-KEM / **40,8 %** utan hybrid ML-KEM. Observerat i urvalet: 314 med hybrid ML-KEM, 189 klassisk TLS 1.3 (34,9 %), 32 äldre TLS ≤ 1.2 (5,9 %) av 535 nåbara hemsidor (551 i urvalet, 16 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **41,1 %** med hybrid ML-KEM / **58,9 %** utan hybrid ML-KEM. Observerat i urvalet: 156 med hybrid ML-KEM, 166 klassisk TLS 1.3 (43,0 %), 59 äldre TLS ≤ 1.2 (15,9 %) av 381 nåbara egenhostade digitala tjänster hos 215 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +18,1 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 535 | 59,2 % (314) | 34,9 % (189) | 5,9 % (32) | 40,8 % (221) |
| Digitala tjänster (egenhostade subdomäner) | 381 | 41,1 % (156) | 43,0 % (166) | 15,9 % (59) | 58,9 % (225) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 40,8 % utan hybrid ML-KEM (95% CI: 37,2 % – 44,4 %, ±3.6 pp) / 59,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 58,9 % utan hybrid ML-KEM (95% CI: 53,5 % – 64,3 %, ±5.4 pp) / 41,1 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 51,6 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 44 | 54,5 % (24) | 29,5 % (13) | 15,9 % (7) | 45,5 % (20) |
| Portaler & e-tjänster | 104 | 51,9 % (54) | 29,8 % (31) | 18,3 % (19) | 48,1 % (50) |
| API:er & applikationer | 50 | 50,0 % (25) | 38,0 % (19) | 12,0 % (6) | 50,0 % (25) |
| VPN & fjärråtkomst | 58 | 15,5 % (9) | 60,3 % (35) | 24,1 % (14) | 84,5 % (49) |
| Webbmejl & Exchange | 125 | 35,2 % (44) | 54,4 % (68) | 10,4 % (13) | 64,8 % (81) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 25 | 76,0 % (19) | 12,0 % (3) | 12,0 % (3) | 24,0 % (6) |
| Storbolag / enterprise (Digitala tjänster) | 23 | 56,5 % (13) | 43,5 % (10) | 0,0 % (0) | 43,5 % (10) |
| Små & medelstora företag (SMF) (Hemsidor) | 465 | 56,8 % (264) | 37,4 % (174) | 5,8 % (27) | 43,2 % (201) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 302 | 38,4 % (116) | 44,4 % (134) | 17,2 % (52) | 61,6 % (186) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 45 | 68,9 % (31) | 26,7 % (12) | 4,4 % (2) | 31,1 % (14) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 56 | 48,2 % (27) | 39,3 % (22) | 12,5 % (7) | 51,8 % (29) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 22 | 72,7 % (16) | 22,7 % (5) | 4,5 % (1) | 27,3 % (6) |
| Offentlig sektor & kommuner (Digitala tjänster) | 44 | 40,9 % (18) | 43,2 % (19) | 15,9 % (7) | 59,1 % (26) |
| Sjukvård & life science (Hemsidor) | 45 | 64,4 % (29) | 26,7 % (12) | 8,9 % (4) | 35,6 % (16) |
| Sjukvård & life science (Digitala tjänster) | 34 | 52,9 % (18) | 47,1 % (16) | 0,0 % (0) | 47,1 % (16) |
| Teknik, industri & övriga branscher (Hemsidor) | 433 | 56,4 % (244) | 37,6 % (163) | 6,0 % (26) | 43,6 % (189) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 284 | 37,3 % (106) | 44,7 % (127) | 18,0 % (51) | 62,7 % (178) |
| Utbildning & forskning (Hemsidor) | 23 | 65,2 % (15) | 30,4 % (7) | 4,3 % (1) | 34,8 % (8) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 551 slumpvis utvalda av 1 968 huvudkontorsverifierade organisationer (551 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (2 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `3116836f4bb9312b476f0c2b`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (336 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (45 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 551):** Microsoft 365: 67,0 % (369) · Other Third-Party MX: 8,7 % (48) · Google Workspace: 8,5 % (47) · No MX: 6,4 % (35) · Nordic/Managed Webhost: 6,0 % (33) · Self-Hosted Domain MX: 1,8 % (10) · Cloud Email Security Gateway: 1,6 % (9).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (215 av 535 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (32,8 %, 125 av 381). Jämförelse: *Webbmejl & Exchange* har 35,2 % med hybrid ML-KEM (10,4 % äldre TLS ≤ 1.2), medan övriga 256 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 43,8 % med hybrid ML-KEM (18,0 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Sydsverige — 2026-12-14.
- https://talva.dev/pqc-index/se22-sydsverige/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
