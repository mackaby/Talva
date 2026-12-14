# Postkvantskydd i Dalarnas län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Dalarnas län (`SE312`, `se312-dalarnas-lan`)
- **Release ID:** `se312-dalarnas-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:25Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Dalarnas län. 82 av 143 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 57,4 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 65 av 144 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **63,9 %** med hybrid ML-KEM / **36,1 %** utan hybrid ML-KEM. Observerat i urvalet: 92 med hybrid ML-KEM, 45 klassisk TLS 1.3 (31,3 %), 7 äldre TLS ≤ 1.2 (4,9 %) av 144 nåbara hemsidor (145 i urvalet, 1 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **42,6 %** med hybrid ML-KEM / **57,4 %** utan hybrid ML-KEM. Observerat i urvalet: 61 med hybrid ML-KEM, 54 klassisk TLS 1.3 (37,8 %), 28 äldre TLS ≤ 1.2 (19,6 %) av 143 nåbara egenhostade digitala tjänster hos 65 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +21,3 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 144 | 63,9 % (92) | 31,3 % (45) | 4,9 % (7) | 36,1 % (52) |
| Digitala tjänster (egenhostade subdomäner) | 143 | 42,6 % (61) | 37,8 % (54) | 19,6 % (28) | 57,4 % (82) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 36,1 % utan hybrid ML-KEM (95% CI: 31,8 % – 40,4 %, ±4.3 pp) / 63,9 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 57,4 % utan hybrid ML-KEM (95% CI: 51,4 % – 63,4 %, ±6.0 pp) / 42,6 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 41,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 41 | 48,8 % (20) | 22,0 % (9) | 29,3 % (12) | 51,2 % (21) |
| API:er & applikationer | 18 | 55,6 % (10) | 33,3 % (6) | 11,1 % (2) | 44,4 % (8) |
| VPN & fjärråtkomst | 26 | 7,7 % (2) | 76,9 % (20) | 15,4 % (4) | 92,3 % (24) |
| Webbmejl & Exchange | 48 | 52,1 % (25) | 33,3 % (16) | 14,6 % (7) | 47,9 % (23) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 120 | 62,5 % (75) | 31,7 % (38) | 5,8 % (7) | 37,5 % (45) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 92 | 40,2 % (37) | 42,4 % (39) | 17,4 % (16) | 59,8 % (55) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 21 | 71,4 % (15) | 28,6 % (6) | 0,0 % (0) | 28,6 % (6) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 46 | 47,8 % (22) | 28,3 % (13) | 23,9 % (11) | 52,2 % (24) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik, industri & övriga branscher (Hemsidor) | 111 | 61,3 % (68) | 34,2 % (38) | 4,5 % (5) | 38,7 % (43) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 93 | 37,6 % (35) | 44,1 % (41) | 18,3 % (17) | 62,4 % (58) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 145 slumpvis utvalda av 208 huvudkontorsverifierade organisationer (145 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (6 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `1f90c5e5ffc7354256d5d937`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (125 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (18 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 145):** Microsoft 365: 77,2 % (112) · Other Third-Party MX: 9,7 % (14) · Google Workspace: 4,1 % (6) · Nordic/Managed Webhost: 4,1 % (6) · No MX: 2,1 % (3) · Self-Hosted Domain MX: 2,1 % (3) · Cloud Email Security Gateway: 0,7 % (1).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (65 av 144 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (33,6 %, 48 av 143). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Dalarnas län — 2026-12-14.
- https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
