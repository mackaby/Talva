# Postkvantskydd i Norra Sverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Norra Sverige (`SE3`, `se3-norra-sverige`)
- **Release ID:** `se3-norra-sverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:31Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se3-norra-sverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Norra Sverige. 441 av 668 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 66,1 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 329 av 793 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **58,9 %** med hybrid ML-KEM / **41,1 %** utan hybrid ML-KEM. Observerat i urvalet: 467 med hybrid ML-KEM, 284 klassisk TLS 1.3 (35,8 %), 42 äldre TLS ≤ 1.2 (5,3 %) av 793 nåbara hemsidor (809 i urvalet, 16 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **33,9 %** med hybrid ML-KEM / **66,1 %** utan hybrid ML-KEM. Observerat i urvalet: 227 med hybrid ML-KEM, 303 klassisk TLS 1.3 (45,4 %), 138 äldre TLS ≤ 1.2 (20,7 %) av 668 nåbara egenhostade digitala tjänster hos 329 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +25,0 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 793 | 58,9 % (467) | 35,8 % (284) | 5,3 % (42) | 41,1 % (326) |
| Digitala tjänster (egenhostade subdomäner) | 668 | 33,9 % (227) | 45,4 % (303) | 20,7 % (138) | 66,1 % (441) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 41,1 % utan hybrid ML-KEM (95% CI: 39,2 % – 43,0 %, ±1.9 pp) / 58,9 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 66,1 % utan hybrid ML-KEM (95% CI: 63,6 % – 68,6 %, ±2.5 pp) / 33,9 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 53,1 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 62 | 29,0 % (18) | 46,8 % (29) | 24,2 % (15) | 71,0 % (44) |
| Portaler & e-tjänster | 191 | 36,6 % (70) | 37,7 % (72) | 25,7 % (49) | 63,4 % (121) |
| API:er & applikationer | 80 | 40,0 % (32) | 45,0 % (36) | 15,0 % (12) | 60,0 % (48) |
| VPN & fjärråtkomst | 139 | 22,3 % (31) | 56,1 % (78) | 21,6 % (30) | 77,7 % (108) |
| Webbmejl & Exchange | 196 | 38,8 % (76) | 44,9 % (88) | 16,3 % (32) | 61,2 % (120) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 19 | 57,9 % (11) | 36,8 % (7) | 5,3 % (1) | 42,1 % (8) |
| Storbolag / enterprise (Digitala tjänster) | 26 | 26,9 % (7) | 61,5 % (16) | 11,5 % (3) | 73,1 % (19) |
| Små & medelstora företag (SMF) (Hemsidor) | 670 | 58,8 % (394) | 35,8 % (240) | 5,4 % (36) | 41,2 % (276) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 449 | 39,4 % (177) | 43,2 % (194) | 17,4 % (78) | 60,6 % (272) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 104 | 59,6 % (62) | 35,6 % (37) | 4,8 % (5) | 40,4 % (42) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 193 | 22,3 % (43) | 48,2 % (93) | 29,5 % (57) | 77,7 % (150) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 63 | 55,6 % (35) | 39,7 % (25) | 4,8 % (3) | 44,4 % (28) |
| Offentlig sektor & kommuner (Digitala tjänster) | 151 | 15,9 % (24) | 51,0 % (77) | 33,1 % (50) | 84,1 % (127) |
| Sjukvård & life science (Hemsidor) | 47 | 59,6 % (28) | 31,9 % (15) | 8,5 % (4) | 40,4 % (19) |
| Sjukvård & life science (Digitala tjänster) | 24 | 66,7 % (16) | 16,7 % (4) | 16,7 % (4) | 33,3 % (8) |
| Bank, finans & försäkring (Hemsidor) | 18 | 66,7 % (12) | 16,7 % (3) | 16,7 % (3) | 33,3 % (6) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 624 | 58,5 % (365) | 36,7 % (229) | 4,8 % (30) | 41,5 % (259) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 439 | 37,4 % (164) | 46,2 % (203) | 16,4 % (72) | 62,6 % (275) |
| Utbildning & forskning (Hemsidor) | 41 | 65,9 % (27) | 29,3 % (12) | 4,9 % (2) | 34,1 % (14) |
| Utbildning & forskning (Digitala tjänster) | 42 | 45,2 % (19) | 38,1 % (16) | 16,7 % (7) | 54,8 % (23) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 809 slumpvis utvalda av 1 167 huvudkontorsverifierade organisationer (809 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerad delgrupp/tjänsterad i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `163b65f66ade2c1d19f581bf`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (590 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (78 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 809):** Microsoft 365: 71,4 % (578) · Other Third-Party MX: 8,8 % (71) · Google Workspace: 7,8 % (63) · Nordic/Managed Webhost: 5,1 % (41) · No MX: 3,7 % (30) · Self-Hosted Domain MX: 2,5 % (20) · Cloud Email Security Gateway: 0,7 % (6).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (329 av 793 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (29,3 %, 196 av 668). Jämförelse: *Webbmejl & Exchange* har 38,8 % med hybrid ML-KEM (16,3 % äldre TLS ≤ 1.2), medan övriga 472 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 32,0 % med hybrid ML-KEM (22,5 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Norra Sverige — 2026-12-14.
- https://talva.dev/pqc-index/se3-norra-sverige/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
