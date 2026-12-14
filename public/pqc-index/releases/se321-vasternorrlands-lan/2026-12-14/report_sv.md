# Postkvantskydd i Västernorrlands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Västernorrlands län (`SE321`, `se321-vasternorrlands-lan`)
- **Release ID:** `se321-vasternorrlands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:13Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se321-vasternorrlands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Västernorrlands län. 84 av 122 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 68,8 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 52 av 118 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **58,5 %** med hybrid ML-KEM / **41,5 %** utan hybrid ML-KEM. Observerat i urvalet: 69 med hybrid ML-KEM, 43 klassisk TLS 1.3 (36,4 %), 6 äldre TLS ≤ 1.2 (5,1 %) av 118 nåbara hemsidor (123 i urvalet, 5 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **31,2 %** med hybrid ML-KEM / **68,8 %** utan hybrid ML-KEM. Observerat i urvalet: 38 med hybrid ML-KEM, 54 klassisk TLS 1.3 (44,3 %), 30 äldre TLS ≤ 1.2 (24,6 %) av 122 nåbara egenhostade digitala tjänster hos 52 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +27,3 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 118 | 58,5 % (69) | 36,4 % (43) | 5,1 % (6) | 41,5 % (49) |
| Digitala tjänster (egenhostade subdomäner) | 122 | 31,2 % (38) | 44,3 % (54) | 24,6 % (30) | 68,8 % (84) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 41,5 % utan hybrid ML-KEM (95% CI: 36,6 % – 46,4 %, ±4.9 pp) / 58,5 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 68,8 % utan hybrid ML-KEM (95% CI: 62,8 % – 74,8 %, ±6.0 pp) / 31,2 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 55,8 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 17 | 35,3 % (6) | 47,1 % (8) | 17,6 % (3) | 64,7 % (11) |
| Portaler & e-tjänster | 33 | 27,3 % (9) | 45,5 % (15) | 27,3 % (9) | 72,7 % (24) |
| API:er & applikationer | 22 | 27,3 % (6) | 45,5 % (10) | 27,3 % (6) | 72,7 % (16) |
| VPN & fjärråtkomst | 20 | 20,0 % (4) | 50,0 % (10) | 30,0 % (6) | 80,0 % (16) |
| Webbmejl & Exchange | 30 | 43,3 % (13) | 36,7 % (11) | 20,0 % (6) | 56,7 % (17) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 102 | 60,8 % (62) | 33,3 % (34) | 5,9 % (6) | 39,2 % (40) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 84 | 41,7 % (35) | 38,1 % (32) | 20,2 % (17) | 58,3 % (49) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 15 | 40,0 % (6) | 60,0 % (9) | 0,0 % (0) | 60,0 % (9) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 34 | 8,8 % (3) | 52,9 % (18) | 38,2 % (13) | 91,2 % (31) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik, industri & övriga branscher (Hemsidor) | 94 | 57,4 % (54) | 36,2 % (34) | 6,4 % (6) | 42,6 % (40) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 81 | 38,3 % (31) | 44,4 % (36) | 17,3 % (14) | 61,7 % (50) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 123 slumpvis utvalda av 177 huvudkontorsverifierade organisationer (123 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (5 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `83090c00b261af3d64b17caf`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (112 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (10 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 123):** Microsoft 365: 58,5 % (72) · Other Third-Party MX: 17,1 % (21) · Nordic/Managed Webhost: 8,1 % (10) · Google Workspace: 6,5 % (8) · No MX: 4,9 % (6) · Self-Hosted Domain MX: 4,1 % (5) · Cloud Email Security Gateway: 0,8 % (1).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (52 av 118 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (27,0 %, 33 av 122). Jämförelse: *Webbmejl & Exchange* har 43,3 % med hybrid ML-KEM (20,0 % äldre TLS ≤ 1.2), medan övriga 92 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 27,2 % med hybrid ML-KEM (26,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Västernorrlands län — 2026-12-14.
- https://talva.dev/pqc-index/se321-vasternorrlands-lan/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
