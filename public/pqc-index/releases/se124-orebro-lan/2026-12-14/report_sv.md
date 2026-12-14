# Postkvantskydd i Örebro län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Örebro län (`SE124`, `se124-orebro-lan`)
- **Release ID:** `se124-orebro-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:17Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se124-orebro-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se124-orebro-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Örebro län. 99 av 146 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 67,9 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 82 av 187 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **56,7 %** med hybrid ML-KEM / **43,3 %** utan hybrid ML-KEM. Observerat i urvalet: 106 med hybrid ML-KEM, 73 klassisk TLS 1.3 (39,1 %), 8 äldre TLS ≤ 1.2 (4,3 %) av 187 nåbara hemsidor (194 i urvalet, 7 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **32,1 %** med hybrid ML-KEM / **67,9 %** utan hybrid ML-KEM. Observerat i urvalet: 47 med hybrid ML-KEM, 80 klassisk TLS 1.3 (54,8 %), 19 äldre TLS ≤ 1.2 (13,1 %) av 146 nåbara egenhostade digitala tjänster hos 82 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +24,6 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 187 | 56,7 % (106) | 39,1 % (73) | 4,3 % (8) | 43,3 % (81) |
| Digitala tjänster (egenhostade subdomäner) | 146 | 32,1 % (47) | 54,8 % (80) | 13,1 % (19) | 67,9 % (99) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 43,3 % utan hybrid ML-KEM (95% CI: 39,3 % – 47,3 %, ±4.0 pp) / 56,7 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 67,9 % utan hybrid ML-KEM (95% CI: 62,7 % – 73,1 %, ±5.2 pp) / 32,1 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 64,7 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 34 | 38,2 % (13) | 50,0 % (17) | 11,8 % (4) | 61,8 % (21) |
| API:er & applikationer | 15 | 26,7 % (4) | 60,0 % (9) | 13,3 % (2) | 73,3 % (11) |
| VPN & fjärråtkomst | 26 | 15,4 % (4) | 61,5 % (16) | 23,1 % (6) | 84,6 % (22) |
| Webbmejl & Exchange | 66 | 39,4 % (26) | 51,5 % (34) | 9,1 % (6) | 60,6 % (40) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 166 | 57,2 % (95) | 38,0 % (63) | 4,8 % (8) | 42,8 % (71) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 119 | 35,3 % (42) | 53,8 % (64) | 10,9 % (13) | 64,7 % (77) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 17 | 52,9 % (9) | 47,1 % (8) | 0,0 % (0) | 47,1 % (8) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 25 | 20,0 % (5) | 56,0 % (14) | 24,0 % (6) | 80,0 % (20) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik, industri & övriga branscher (Hemsidor) | 157 | 58,0 % (91) | 37,6 % (59) | 4,5 % (7) | 42,0 % (66) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 114 | 35,1 % (40) | 54,4 % (62) | 10,5 % (12) | 64,9 % (74) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 194 slumpvis utvalda av 279 huvudkontorsverifierade organisationer (194 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (6 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `6cadc2cefe24c97117b6b42a`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (136 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (10 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 194):** Microsoft 365: 77,3 % (150) · Nordic/Managed Webhost: 6,7 % (13) · Other Third-Party MX: 6,7 % (13) · Google Workspace: 4,6 % (9) · No MX: 2,6 % (5) · Cloud Email Security Gateway: 1,0 % (2) · Self-Hosted Domain MX: 1,0 % (2).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (82 av 187 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (45,2 %, 66 av 146). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Örebro län — 2026-12-14.
- https://talva.dev/pqc-index/se124-orebro-lan/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
