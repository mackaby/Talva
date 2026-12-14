# Postkvantskydd i Kalmar län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Kalmar län (`SE213`, `se213-kalmar-lan`)
- **Release ID:** `se213-kalmar-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:08Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se213-kalmar-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Kalmar län. 56 av 104 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 53,9 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 57 av 119 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **65,6 %** med hybrid ML-KEM / **34,4 %** utan hybrid ML-KEM. Observerat i urvalet: 78 med hybrid ML-KEM, 34 klassisk TLS 1.3 (28,5 %), 7 äldre TLS ≤ 1.2 (5,9 %) av 119 nåbara hemsidor (122 i urvalet, 3 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **46,1 %** med hybrid ML-KEM / **53,9 %** utan hybrid ML-KEM. Observerat i urvalet: 48 med hybrid ML-KEM, 39 klassisk TLS 1.3 (37,7 %), 17 äldre TLS ≤ 1.2 (16,2 %) av 104 nåbara egenhostade digitala tjänster hos 57 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +19,5 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 119 | 65,6 % (78) | 28,5 % (34) | 5,9 % (7) | 34,4 % (41) |
| Digitala tjänster (egenhostade subdomäner) | 104 | 46,1 % (48) | 37,7 % (39) | 16,2 % (17) | 53,9 % (56) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 34,4 % utan hybrid ML-KEM (95% CI: 29,6 % – 39,2 %, ±4.8 pp) / 65,6 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 53,9 % utan hybrid ML-KEM (95% CI: 48,1 % – 59,7 %, ±5.8 pp) / 46,1 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 40,3 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 32 | 31,3 % (10) | 43,8 % (14) | 25,0 % (8) | 68,8 % (22) |
| VPN & fjärråtkomst | 19 | 36,8 % (7) | 42,1 % (8) | 21,1 % (4) | 63,2 % (12) |
| Webbmejl & Exchange | 37 | 59,5 % (22) | 29,7 % (11) | 10,8 % (4) | 40,5 % (15) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 96 | 65,6 % (63) | 29,2 % (28) | 5,2 % (5) | 34,4 % (33) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 71 | 53,5 % (38) | 32,4 % (23) | 14,1 % (10) | 46,5 % (33) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 18 | 61,1 % (11) | 33,3 % (6) | 5,6 % (1) | 38,9 % (7) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 22 | 18,2 % (4) | 50,0 % (11) | 31,8 % (7) | 81,8 % (18) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik, industri & övriga branscher (Hemsidor) | 90 | 65,6 % (59) | 27,8 % (25) | 6,7 % (6) | 34,4 % (31) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 77 | 53,2 % (41) | 35,1 % (27) | 11,7 % (9) | 46,8 % (36) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 122 slumpvis utvalda av 177 huvudkontorsverifierade organisationer (122 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (7 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `6a3d390673a45464a4ec98fd`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (89 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (15 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 122):** Microsoft 365: 68,0 % (83) · Google Workspace: 8,2 % (10) · Other Third-Party MX: 7,4 % (9) · No MX: 6,6 % (8) · Nordic/Managed Webhost: 4,9 % (6) · Self-Hosted Domain MX: 2,5 % (3) · Cloud Email Security Gateway: 2,5 % (3).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (57 av 119 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (35,6 %, 37 av 104). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Kalmar län — 2026-12-14.
- https://talva.dev/pqc-index/se213-kalmar-lan/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
