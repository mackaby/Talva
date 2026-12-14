# Postkvantskydd i Södra Sverige (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Södra Sverige (`SE2`, `se2-sodra-sverige`)
- **Release ID:** `se2-sodra-sverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:45:17Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Södra Sverige. 620 av 941 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 64,4 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 581 av 1 670 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **59,2 %** med hybrid ML-KEM / **40,8 %** utan hybrid ML-KEM. Observerat i urvalet: 977 med hybrid ML-KEM, 606 klassisk TLS 1.3 (35,7 %), 87 äldre TLS ≤ 1.2 (5,1 %) av 1 670 nåbara hemsidor (1 727 i urvalet, 57 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **35,6 %** med hybrid ML-KEM / **64,4 %** utan hybrid ML-KEM. Observerat i urvalet: 321 med hybrid ML-KEM, 417 klassisk TLS 1.3 (43,6 %), 203 äldre TLS ≤ 1.2 (20,8 %) av 941 nåbara egenhostade digitala tjänster hos 581 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +23,6 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 670 | 59,2 % (977) | 35,7 % (606) | 5,1 % (87) | 40,8 % (693) |
| Digitala tjänster (egenhostade subdomäner) | 941 | 35,6 % (321) | 43,6 % (417) | 20,8 % (203) | 64,4 % (620) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 40,8 % utan hybrid ML-KEM (95% CI: 38,7 % – 42,9 %, ±2.1 pp) / 59,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 64,4 % utan hybrid ML-KEM (95% CI: 60,8 % – 68,0 %, ±3.6 pp) / 35,6 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 62,6 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 69 | 33,3 % (23) | 39,1 % (27) | 27,5 % (19) | 66,7 % (46) |
| Portaler & e-tjänster | 157 | 26,8 % (42) | 40,1 % (63) | 33,1 % (52) | 73,2 % (115) |
| API:er & applikationer | 137 | 46,0 % (63) | 38,0 % (52) | 16,1 % (22) | 54,0 % (74) |
| VPN & fjärråtkomst | 188 | 19,7 % (37) | 48,9 % (92) | 31,4 % (59) | 80,3 % (151) |
| Webbmejl & Exchange | 390 | 40,0 % (156) | 46,9 % (183) | 13,1 % (51) | 60,0 % (234) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 69 | 62,3 % (43) | 29,0 % (20) | 8,7 % (6) | 37,7 % (26) |
| Storbolag / enterprise (Digitala tjänster) | 50 | 44,0 % (22) | 44,0 % (22) | 12,0 % (6) | 56,0 % (28) |
| Små & medelstora företag (SMF) (Hemsidor) | 1 451 | 58,8 % (853) | 36,5 % (529) | 4,8 % (69) | 41,2 % (598) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 768 | 35,3 % (271) | 45,3 % (348) | 19,4 % (149) | 64,7 % (497) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 150 | 54,0 % (81) | 38,0 % (57) | 8,0 % (12) | 46,0 % (69) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 123 | 22,8 % (28) | 38,2 % (47) | 39,0 % (48) | 77,2 % (95) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 89 | 52,8 % (47) | 36,0 % (32) | 11,2 % (10) | 47,2 % (42) |
| Offentlig sektor & kommuner (Digitala tjänster) | 99 | 19,2 % (19) | 35,4 % (35) | 45,5 % (45) | 80,8 % (80) |
| Sjukvård & life science (Hemsidor) | 95 | 54,7 % (52) | 43,2 % (41) | 2,1 % (2) | 45,3 % (43) |
| Sjukvård & life science (Digitala tjänster) | 44 | 36,4 % (16) | 56,8 % (25) | 6,8 % (3) | 63,6 % (28) |
| Bank, finans & försäkring (Hemsidor) | 43 | 51,2 % (22) | 41,9 % (18) | 7,0 % (3) | 48,8 % (21) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 1 382 | 59,5 % (822) | 35,5 % (490) | 5,1 % (70) | 40,5 % (560) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 763 | 35,5 % (271) | 44,8 % (342) | 19,7 % (150) | 64,5 % (492) |
| Utbildning & forskning (Hemsidor) | 61 | 55,7 % (34) | 41,0 % (25) | 3,3 % (2) | 44,3 % (27) |
| Utbildning & forskning (Digitala tjänster) | 24 | 37,5 % (9) | 50,0 % (12) | 12,5 % (3) | 62,5 % (15) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 727 slumpvis utvalda av 4 692 huvudkontorsverifierade organisationer (1 727 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerad delgrupp/tjänsterad i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `3723e5be9399ef89c7aa4224`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (581 av 1 670 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (41,4 %, 390 av 941). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 40,0 % med hybrid ML-KEM (13,1 % äldre TLS ≤ 1.2), medan övriga 551 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 29,9 % med hybrid ML-KEM (27,6 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Södra Sverige — 2026-12-13.
- https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
