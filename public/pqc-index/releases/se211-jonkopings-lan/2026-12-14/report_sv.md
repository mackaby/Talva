# Postkvantskydd i Jönköpings län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Jönköpings län (`SE211`, `se211-jonkopings-lan`)
- **Release ID:** `se211-jonkopings-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:22Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Jönköpings län. 117 av 168 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 69,6 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 85 av 229 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **57,6 %** med hybrid ML-KEM / **42,4 %** utan hybrid ML-KEM. Observerat i urvalet: 132 med hybrid ML-KEM, 79 klassisk TLS 1.3 (34,5 %), 18 äldre TLS ≤ 1.2 (7,9 %) av 229 nåbara hemsidor (238 i urvalet, 9 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **30,4 %** med hybrid ML-KEM / **69,6 %** utan hybrid ML-KEM. Observerat i urvalet: 51 med hybrid ML-KEM, 68 klassisk TLS 1.3 (40,4 %), 49 äldre TLS ≤ 1.2 (29,2 %) av 168 nåbara egenhostade digitala tjänster hos 85 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +27,2 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 229 | 57,6 % (132) | 34,5 % (79) | 7,9 % (18) | 42,4 % (97) |
| Digitala tjänster (egenhostade subdomäner) | 168 | 30,4 % (51) | 40,4 % (68) | 29,2 % (49) | 69,6 % (117) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 42,4 % utan hybrid ML-KEM (95% CI: 38,8 % – 46,0 %, ±3.6 pp) / 57,6 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 69,6 % utan hybrid ML-KEM (95% CI: 65,2 % – 74,0 %, ±4.4 pp) / 30,4 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 55,2 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 15 | 33,3 % (5) | 20,0 % (3) | 46,7 % (7) | 66,7 % (10) |
| Portaler & e-tjänster | 42 | 21,4 % (9) | 42,9 % (18) | 35,7 % (15) | 78,6 % (33) |
| API:er & applikationer | 25 | 32,0 % (8) | 56,0 % (14) | 12,0 % (3) | 68,0 % (17) |
| VPN & fjärråtkomst | 42 | 38,1 % (16) | 31,0 % (13) | 31,0 % (13) | 61,9 % (26) |
| Webbmejl & Exchange | 44 | 29,5 % (13) | 45,5 % (20) | 25,0 % (11) | 70,5 % (31) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 203 | 58,6 % (119) | 35,0 % (71) | 6,4 % (13) | 41,4 % (84) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 123 | 35,8 % (44) | 44,7 % (55) | 19,5 % (24) | 64,2 % (79) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 19 | 47,4 % (9) | 31,6 % (6) | 21,1 % (4) | 52,6 % (10) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 41 | 9,8 % (4) | 29,3 % (12) | 61,0 % (25) | 90,2 % (37) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 15 | 40,0 % (6) | 33,3 % (5) | 26,7 % (4) | 60,0 % (9) |
| Offentlig sektor & kommuner (Digitala tjänster) | 41 | 9,8 % (4) | 29,3 % (12) | 61,0 % (25) | 90,2 % (37) |
| Teknik, industri & övriga branscher (Hemsidor) | 198 | 59,1 % (117) | 34,3 % (68) | 6,6 % (13) | 40,9 % (81) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 125 | 36,8 % (46) | 44,0 % (55) | 19,2 % (24) | 63,2 % (79) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 238 slumpvis utvalda av 342 huvudkontorsverifierade organisationer (238 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `1e55e7bf2a4ac94411e20169`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (154 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (14 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 238):** Microsoft 365: 73,9 % (176) · Other Third-Party MX: 11,8 % (28) · No MX: 4,2 % (10) · Nordic/Managed Webhost: 3,8 % (9) · Google Workspace: 2,5 % (6) · Cloud Email Security Gateway: 2,5 % (6) · Self-Hosted Domain MX: 1,3 % (3).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (85 av 229 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (26,2 %, 44 av 168). Jämförelse: *Webbmejl & Exchange* har 29,5 % med hybrid ML-KEM (25,0 % äldre TLS ≤ 1.2), medan övriga 124 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 30,6 % med hybrid ML-KEM (30,6 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Jönköpings län — 2026-12-14.
- https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
