# Postkvantskydd i Uppsala län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Uppsala län (`SE121`, `se121-uppsala-lan`)
- **Release ID:** `se121-uppsala-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:27Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se121-uppsala-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Uppsala län. 86 av 139 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 62,0 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 73 av 201 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **51,3 %** med hybrid ML-KEM / **48,7 %** utan hybrid ML-KEM. Observerat i urvalet: 103 med hybrid ML-KEM, 89 klassisk TLS 1.3 (44,3 %), 9 äldre TLS ≤ 1.2 (4,5 %) av 201 nåbara hemsidor (207 i urvalet, 6 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **38,0 %** med hybrid ML-KEM / **62,0 %** utan hybrid ML-KEM. Observerat i urvalet: 53 med hybrid ML-KEM, 53 klassisk TLS 1.3 (38,1 %), 33 äldre TLS ≤ 1.2 (23,8 %) av 139 nåbara egenhostade digitala tjänster hos 73 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +13,3 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 201 | 51,3 % (103) | 44,3 % (89) | 4,5 % (9) | 48,7 % (98) |
| Digitala tjänster (egenhostade subdomäner) | 139 | 38,0 % (53) | 38,1 % (53) | 23,8 % (33) | 62,0 % (86) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 48,7 % utan hybrid ML-KEM (95% CI: 44,9 % – 52,5 %, ±3.8 pp) / 51,3 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 62,0 % utan hybrid ML-KEM (95% CI: 55,8 % – 68,2 %, ±6.2 pp) / 38,0 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 54,7 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 29 | 44,8 % (13) | 27,6 % (8) | 27,6 % (8) | 55,2 % (16) |
| API:er & applikationer | 26 | 42,3 % (11) | 30,8 % (8) | 26,9 % (7) | 57,7 % (15) |
| VPN & fjärråtkomst | 20 | 20,0 % (4) | 40,0 % (8) | 40,0 % (8) | 80,0 % (16) |
| Webbmejl & Exchange | 52 | 38,5 % (20) | 50,0 % (26) | 11,5 % (6) | 61,5 % (32) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 171 | 50,3 % (86) | 45,0 % (77) | 4,7 % (8) | 49,7 % (85) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 93 | 40,9 % (38) | 39,8 % (37) | 19,4 % (18) | 59,1 % (55) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 26 | 57,7 % (15) | 42,3 % (11) | 0,0 % (0) | 42,3 % (11) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 34 | 38,2 % (13) | 32,4 % (11) | 29,4 % (10) | 61,8 % (21) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Sjukvård & life science (Hemsidor) | 15 | 26,7 % (4) | 73,3 % (11) | 0,0 % (0) | 73,3 % (11) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 155 | 51,6 % (80) | 42,6 % (66) | 5,8 % (9) | 48,4 % (75) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 88 | 40,9 % (36) | 42,0 % (37) | 17,0 % (15) | 59,1 % (52) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 207 slumpvis utvalda av 298 huvudkontorsverifierade organisationer (207 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (6 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `56278125924b23d99466a908`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (126 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (13 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 207):** Microsoft 365: 60,9 % (126) · Google Workspace: 16,9 % (35) · Nordic/Managed Webhost: 8,7 % (18) · Other Third-Party MX: 6,3 % (13) · No MX: 4,8 % (10) · Self-Hosted Domain MX: 2,4 % (5).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (73 av 201 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (37,4 %, 52 av 139). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Uppsala län — 2026-12-14.
- https://talva.dev/pqc-index/se121-uppsala-lan/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
