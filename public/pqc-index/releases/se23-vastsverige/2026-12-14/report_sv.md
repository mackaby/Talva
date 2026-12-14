# Postkvantskydd i Västsverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Västsverige (`SE23`, `se23-vastsverige`)
- **Release ID:** `se23-vastsverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:23Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se23-vastsverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Västsverige. 338 av 561 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 59,7 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 283 av 660 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **62,5 %** med hybrid ML-KEM / **37,5 %** utan hybrid ML-KEM. Observerat i urvalet: 407 med hybrid ML-KEM, 202 klassisk TLS 1.3 (30,3 %), 51 äldre TLS ≤ 1.2 (7,2 %) av 660 nåbara hemsidor (669 i urvalet, 9 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **40,3 %** med hybrid ML-KEM / **59,7 %** utan hybrid ML-KEM. Observerat i urvalet: 223 med hybrid ML-KEM, 255 klassisk TLS 1.3 (45,4 %), 83 äldre TLS ≤ 1.2 (14,3 %) av 561 nåbara egenhostade digitala tjänster hos 283 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +22,2 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 660 | 62,5 % (407) | 30,3 % (202) | 7,2 % (51) | 37,5 % (253) |
| Digitala tjänster (egenhostade subdomäner) | 561 | 40,3 % (223) | 45,4 % (255) | 14,3 % (83) | 59,7 % (338) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 37,5 % utan hybrid ML-KEM (95% CI: 34,3 % – 40,7 %, ±3.2 pp) / 62,5 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 59,7 % utan hybrid ML-KEM (95% CI: 55,0 % – 64,4 %, ±4.7 pp) / 40,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 49,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 45 | 42,2 % (19) | 35,6 % (16) | 22,2 % (10) | 57,8 % (26) |
| Portaler & e-tjänster | 157 | 45,2 % (71) | 43,9 % (69) | 10,8 % (17) | 54,8 % (86) |
| API:er & applikationer | 96 | 52,1 % (50) | 30,2 % (29) | 17,7 % (17) | 47,9 % (46) |
| VPN & fjärråtkomst | 100 | 14,0 % (14) | 55,0 % (55) | 31,0 % (31) | 86,0 % (86) |
| Webbmejl & Exchange | 163 | 42,3 % (69) | 52,8 % (86) | 4,9 % (8) | 57,7 % (94) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 30 | 66,7 % (20) | 20,0 % (6) | 13,3 % (4) | 33,3 % (10) |
| Storbolag / enterprise (Digitala tjänster) | 46 | 37,0 % (17) | 54,3 % (25) | 8,7 % (4) | 63,0 % (29) |
| Små & medelstora företag (SMF) (Hemsidor) | 572 | 61,2 % (350) | 31,1 % (178) | 7,7 % (44) | 38,8 % (222) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 429 | 41,3 % (177) | 44,8 % (192) | 14,0 % (60) | 58,7 % (252) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 58 | 63,8 % (37) | 31,0 % (18) | 5,2 % (3) | 36,2 % (21) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 86 | 33,7 % (29) | 44,2 % (38) | 22,1 % (19) | 66,3 % (57) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 35 | 60,0 % (21) | 34,3 % (12) | 5,7 % (2) | 40,0 % (14) |
| Offentlig sektor & kommuner (Digitala tjänster) | 61 | 29,5 % (18) | 44,3 % (27) | 26,2 % (16) | 70,5 % (43) |
| Sjukvård & life science (Hemsidor) | 41 | 51,2 % (21) | 46,3 % (19) | 2,4 % (1) | 48,8 % (20) |
| Sjukvård & life science (Digitala tjänster) | 37 | 40,5 % (15) | 51,4 % (19) | 8,1 % (3) | 59,5 % (22) |
| Bank, finans & försäkring (Hemsidor) | 19 | 57,9 % (11) | 36,8 % (7) | 5,3 % (1) | 42,1 % (8) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 542 | 62,4 % (338) | 29,2 % (158) | 8,5 % (46) | 37,6 % (204) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 432 | 41,0 % (177) | 45,4 % (196) | 13,7 % (59) | 59,0 % (255) |
| Utbildning & forskning (Hemsidor) | 23 | 69,6 % (16) | 26,1 % (6) | 4,3 % (1) | 30,4 % (7) |
| Utbildning & forskning (Digitala tjänster) | 25 | 44,0 % (11) | 44,0 % (11) | 12,0 % (3) | 56,0 % (14) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 669 slumpvis utvalda av 1 991 huvudkontorsverifierade organisationer (669 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerad delgrupp/tjänsterad i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `3f91a887fa16b2c9a5c5e77b`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (502 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (59 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 669):** Microsoft 365: 71,2 % (476) · Other Third-Party MX: 6,9 % (46) · Google Workspace: 6,9 % (46) · No MX: 5,5 % (37) · Nordic/Managed Webhost: 4,8 % (32) · Cloud Email Security Gateway: 3,0 % (20) · Self-Hosted Domain MX: 1,8 % (12).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (283 av 660 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (29,1 %, 163 av 561). Jämförelse: *Webbmejl & Exchange* har 42,3 % med hybrid ML-KEM (4,9 % äldre TLS ≤ 1.2), medan övriga 398 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 38,7 % med hybrid ML-KEM (18,8 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Västsverige — 2026-12-14.
- https://talva.dev/pqc-index/se23-vastsverige/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
