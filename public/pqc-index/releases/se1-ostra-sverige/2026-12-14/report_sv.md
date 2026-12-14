# Postkvantskydd i Östra Sverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Östra Sverige (`SE1`, `se1-ostra-sverige`)
- **Release ID:** `se1-ostra-sverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:37Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Östra Sverige. 649 av 1 131 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 50,8 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 595 av 1 489 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **65,6 %** med hybrid ML-KEM / **34,4 %** utan hybrid ML-KEM. Observerat i urvalet: 899 med hybrid ML-KEM, 503 klassisk TLS 1.3 (28,4 %), 87 äldre TLS ≤ 1.2 (6,1 %) av 1 489 nåbara hemsidor (1 532 i urvalet, 43 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **49,2 %** med hybrid ML-KEM / **50,8 %** utan hybrid ML-KEM. Observerat i urvalet: 482 med hybrid ML-KEM, 451 klassisk TLS 1.3 (34,9 %), 198 äldre TLS ≤ 1.2 (15,9 %) av 1 131 nåbara egenhostade digitala tjänster hos 595 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +16,4 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 489 | 65,6 % (899) | 28,4 % (503) | 6,1 % (87) | 34,4 % (590) |
| Digitala tjänster (egenhostade subdomäner) | 1 131 | 49,2 % (482) | 34,9 % (451) | 15,9 % (198) | 50,8 % (649) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 34,4 % utan hybrid ML-KEM (95% CI: 31,2 % – 37,6 %, ±3.2 pp) / 65,6 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 50,8 % utan hybrid ML-KEM (95% CI: 46,1 % – 55,5 %, ±4.7 pp) / 49,2 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 41,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 98 | 51,0 % (50) | 25,5 % (25) | 23,5 % (23) | 49,0 % (48) |
| Portaler & e-tjänster | 291 | 51,2 % (149) | 32,3 % (94) | 16,5 % (48) | 48,8 % (142) |
| API:er & applikationer | 224 | 50,9 % (114) | 32,1 % (72) | 17,0 % (38) | 49,1 % (110) |
| VPN & fjärråtkomst | 164 | 18,9 % (31) | 46,3 % (76) | 34,8 % (57) | 81,1 % (133) |
| Webbmejl & Exchange | 354 | 39,0 % (138) | 52,0 % (184) | 9,0 % (32) | 61,0 % (216) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 54 | 61,1 % (33) | 29,6 % (16) | 9,3 % (5) | 38,9 % (21) |
| Storbolag / enterprise (Digitala tjänster) | 81 | 40,7 % (33) | 35,8 % (29) | 23,5 % (19) | 59,3 % (48) |
| Små & medelstora företag (SMF) (Hemsidor) | 1 287 | 60,2 % (775) | 33,7 % (434) | 6,1 % (78) | 39,8 % (512) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 848 | 45,2 % (383) | 39,4 % (334) | 15,4 % (131) | 54,8 % (465) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 148 | 61,5 % (91) | 35,8 % (53) | 2,7 % (4) | 38,5 % (57) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 202 | 32,7 % (66) | 43,6 % (88) | 23,8 % (48) | 67,3 % (136) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 77 | 68,8 % (53) | 27,3 % (21) | 3,9 % (3) | 31,2 % (24) |
| Offentlig sektor & kommuner (Digitala tjänster) | 157 | 29,9 % (47) | 42,0 % (66) | 28,0 % (44) | 70,1 % (110) |
| Sjukvård & life science (Hemsidor) | 94 | 57,4 % (54) | 40,4 % (38) | 2,1 % (2) | 42,6 % (40) |
| Sjukvård & life science (Digitala tjänster) | 56 | 51,8 % (29) | 28,6 % (16) | 19,6 % (11) | 48,2 % (27) |
| Bank, finans & försäkring (Hemsidor) | 41 | 80,5 % (33) | 14,6 % (6) | 4,9 % (2) | 19,5 % (8) |
| Bank, finans & försäkring (Digitala tjänster) | 48 | 39,6 % (19) | 31,3 % (15) | 29,2 % (14) | 60,4 % (29) |
| Teknik, industri & övriga branscher (Hemsidor) | 1 206 | 59,8 % (721) | 33,7 % (406) | 6,6 % (79) | 40,2 % (485) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 825 | 44,6 % (368) | 40,2 % (332) | 15,2 % (125) | 55,4 % (457) |
| Utbildning & forskning (Hemsidor) | 71 | 53,5 % (38) | 45,1 % (32) | 1,4 % (1) | 46,5 % (33) |
| Utbildning & forskning (Digitala tjänster) | 45 | 42,2 % (19) | 48,9 % (22) | 8,9 % (4) | 57,8 % (26) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 532 slumpvis utvalda av 7 722 huvudkontorsverifierade organisationer (1 532 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `a4f599ededbdc22ccbef3e11`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (1 030 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (101 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 1 532):** Microsoft 365: 67,6 % (1 035) · Google Workspace: 12,1 % (186) · Other Third-Party MX: 7,0 % (107) · Nordic/Managed Webhost: 5,5 % (85) · No MX: 4,3 % (66) · Self-Hosted Domain MX: 2,0 % (31) · Cloud Email Security Gateway: 1,4 % (22).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (595 av 1 489 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (31,3 %, 354 av 1 131). Jämförelse: *Webbmejl & Exchange* har 39,0 % med hybrid ML-KEM (9,0 % äldre TLS ≤ 1.2), medan övriga 777 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 44,3 % med hybrid ML-KEM (21,4 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Östra Sverige — 2026-12-14.
- https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
