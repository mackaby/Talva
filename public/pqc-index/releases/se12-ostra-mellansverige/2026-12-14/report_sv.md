# Postkvantskydd i Östra Mellansverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Östra Mellansverige (`SE12`, `se12-ostra-mellansverige`)
- **Release ID:** `se12-ostra-mellansverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:37Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Östra Mellansverige. 444 av 709 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 62,6 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 388 av 1 004 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **56,9 %** med hybrid ML-KEM / **43,1 %** utan hybrid ML-KEM. Observerat i urvalet: 571 med hybrid ML-KEM, 376 klassisk TLS 1.3 (37,4 %), 57 äldre TLS ≤ 1.2 (5,7 %) av 1 004 nåbara hemsidor (1 032 i urvalet, 28 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **37,4 %** med hybrid ML-KEM / **62,6 %** utan hybrid ML-KEM. Observerat i urvalet: 265 med hybrid ML-KEM, 311 klassisk TLS 1.3 (43,9 %), 133 äldre TLS ≤ 1.2 (18,8 %) av 709 nåbara egenhostade digitala tjänster hos 388 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +19,5 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 004 | 56,9 % (571) | 37,4 % (376) | 5,7 % (57) | 43,1 % (433) |
| Digitala tjänster (egenhostade subdomäner) | 709 | 37,4 % (265) | 43,9 % (311) | 18,8 % (133) | 62,6 % (444) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 43,1 % utan hybrid ML-KEM (95% CI: 41,4 % – 44,8 %, ±1.7 pp) / 56,9 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 62,6 % utan hybrid ML-KEM (95% CI: 60,0 % – 65,2 %, ±2.6 pp) / 37,4 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 56,1 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 62 | 43,5 % (27) | 30,6 % (19) | 25,8 % (16) | 56,5 % (35) |
| Portaler & e-tjänster | 184 | 45,7 % (84) | 35,9 % (66) | 18,5 % (34) | 54,3 % (100) |
| API:er & applikationer | 114 | 43,9 % (50) | 38,6 % (44) | 17,5 % (20) | 56,1 % (64) |
| VPN & fjärråtkomst | 117 | 17,1 % (20) | 48,7 % (57) | 34,2 % (40) | 82,9 % (97) |
| Webbmejl & Exchange | 232 | 36,2 % (84) | 53,9 % (125) | 9,9 % (23) | 63,8 % (148) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 23 | 69,6 % (16) | 26,1 % (6) | 4,3 % (1) | 30,4 % (7) |
| Storbolag / enterprise (Digitala tjänster) | 40 | 35,0 % (14) | 42,5 % (17) | 22,5 % (9) | 65,0 % (26) |
| Små & medelstora företag (SMF) (Hemsidor) | 882 | 56,6 % (499) | 37,3 % (329) | 6,1 % (54) | 43,4 % (383) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 537 | 39,7 % (213) | 43,9 % (236) | 16,4 % (88) | 60,3 % (324) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 99 | 56,6 % (56) | 41,4 % (41) | 2,0 % (2) | 43,4 % (43) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 132 | 28,8 % (38) | 43,9 % (58) | 27,3 % (36) | 71,2 % (94) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 48 | 62,5 % (30) | 35,4 % (17) | 2,1 % (1) | 37,5 % (18) |
| Offentlig sektor & kommuner (Digitala tjänster) | 100 | 27,0 % (27) | 40,0 % (40) | 33,0 % (33) | 73,0 % (73) |
| Sjukvård & life science (Hemsidor) | 63 | 47,6 % (30) | 50,8 % (32) | 1,6 % (1) | 52,4 % (33) |
| Sjukvård & life science (Digitala tjänster) | 43 | 46,5 % (20) | 27,9 % (12) | 25,6 % (11) | 53,5 % (23) |
| Bank, finans & försäkring (Hemsidor) | 23 | 69,6 % (16) | 21,7 % (5) | 8,7 % (2) | 30,4 % (7) |
| Bank, finans & försäkring (Digitala tjänster) | 21 | 33,3 % (7) | 23,8 % (5) | 42,9 % (9) | 66,7 % (14) |
| Teknik, industri & övriga branscher (Hemsidor) | 819 | 57,3 % (469) | 36,4 % (298) | 6,3 % (52) | 42,7 % (350) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 513 | 39,0 % (200) | 46,0 % (236) | 15,0 % (77) | 61,0 % (313) |
| Utbildning & forskning (Hemsidor) | 51 | 51,0 % (26) | 47,1 % (24) | 2,0 % (1) | 49,0 % (25) |
| Utbildning & forskning (Digitala tjänster) | 32 | 34,4 % (11) | 56,3 % (18) | 9,4 % (3) | 65,6 % (21) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 032 slumpvis utvalda av 1 483 huvudkontorsverifierade organisationer (1 032 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `48947c729bef7ad0f723b3cc`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (645 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (64 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 1 032):** Microsoft 365: 70,8 % (731) · Google Workspace: 9,7 % (100) · Other Third-Party MX: 7,1 % (73) · Nordic/Managed Webhost: 5,5 % (57) · No MX: 4,0 % (41) · Self-Hosted Domain MX: 1,6 % (17) · Cloud Email Security Gateway: 1,3 % (13).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (388 av 1 004 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (32,7 %, 232 av 709). Jämförelse: *Webbmejl & Exchange* har 36,2 % med hybrid ML-KEM (9,9 % äldre TLS ≤ 1.2), medan övriga 477 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 37,9 % med hybrid ML-KEM (23,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Östra Mellansverige — 2026-12-14.
- https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
