# Postkvantskydd i Södra Sverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Södra Sverige (`SE2`, `se2-sodra-sverige`)
- **Release ID:** `se2-sodra-sverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:23Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Södra Sverige. 787 av 1 310 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 59,6 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 694 av 1 688 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **60,5 %** med hybrid ML-KEM / **39,5 %** utan hybrid ML-KEM. Observerat i urvalet: 1 009 med hybrid ML-KEM, 562 klassisk TLS 1.3 (32,9 %), 117 äldre TLS ≤ 1.2 (6,6 %) av 1 688 nåbara hemsidor (1 727 i urvalet, 39 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **40,4 %** med hybrid ML-KEM / **59,6 %** utan hybrid ML-KEM. Observerat i urvalet: 523 med hybrid ML-KEM, 560 klassisk TLS 1.3 (43,4 %), 227 äldre TLS ≤ 1.2 (16,2 %) av 1 310 nåbara egenhostade digitala tjänster hos 694 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +20,1 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 688 | 60,5 % (1 009) | 32,9 % (562) | 6,6 % (117) | 39,5 % (679) |
| Digitala tjänster (egenhostade subdomäner) | 1 310 | 40,4 % (523) | 43,4 % (560) | 16,2 % (227) | 59,6 % (787) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 39,5 % utan hybrid ML-KEM (95% CI: 37,4 % – 41,6 %, ±2.1 pp) / 60,5 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 59,6 % utan hybrid ML-KEM (95% CI: 56,5 % – 62,7 %, ±3.1 pp) / 40,4 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 50,3 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 119 | 45,4 % (54) | 32,8 % (39) | 21,8 % (26) | 54,6 % (65) |
| Portaler & e-tjänster | 361 | 43,8 % (158) | 37,7 % (136) | 18,6 % (67) | 56,2 % (203) |
| API:er & applikationer | 196 | 50,0 % (98) | 35,7 % (70) | 14,3 % (28) | 50,0 % (98) |
| VPN & fjärråtkomst | 239 | 21,3 % (51) | 49,8 % (119) | 28,9 % (69) | 78,7 % (188) |
| Webbmejl & Exchange | 395 | 41,0 % (162) | 49,6 % (196) | 9,4 % (37) | 59,0 % (233) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 70 | 71,4 % (50) | 15,7 % (11) | 12,9 % (9) | 28,6 % (20) |
| Storbolag / enterprise (Digitala tjänster) | 89 | 48,3 % (43) | 47,2 % (42) | 4,5 % (4) | 51,7 % (46) |
| Små & medelstora företag (SMF) (Hemsidor) | 1 468 | 58,9 % (864) | 34,5 % (507) | 6,6 % (97) | 41,1 % (604) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 1 001 | 41,1 % (411) | 42,9 % (429) | 16,1 % (161) | 58,9 % (590) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 150 | 63,3 % (95) | 29,3 % (44) | 7,3 % (11) | 36,7 % (55) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 220 | 31,4 % (69) | 40,5 % (89) | 28,2 % (62) | 68,6 % (151) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 88 | 60,2 % (53) | 29,5 % (26) | 10,2 % (9) | 39,8 % (35) |
| Offentlig sektor & kommuner (Digitala tjänster) | 175 | 26,9 % (47) | 39,4 % (69) | 33,7 % (59) | 73,1 % (128) |
| Sjukvård & life science (Hemsidor) | 110 | 57,3 % (63) | 37,3 % (41) | 5,5 % (6) | 42,7 % (47) |
| Sjukvård & life science (Digitala tjänster) | 80 | 46,3 % (37) | 47,5 % (38) | 6,3 % (5) | 53,8 % (43) |
| Bank, finans & försäkring (Hemsidor) | 38 | 71,1 % (27) | 26,3 % (10) | 2,6 % (1) | 28,9 % (11) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 1 390 | 59,3 % (824) | 33,6 % (467) | 7,1 % (99) | 40,7 % (566) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 997 | 41,1 % (410) | 43,1 % (430) | 15,7 % (157) | 58,9 % (587) |
| Utbildning & forskning (Hemsidor) | 62 | 67,7 % (42) | 29,0 % (18) | 3,2 % (2) | 32,3 % (20) |
| Utbildning & forskning (Digitala tjänster) | 45 | 48,9 % (22) | 44,4 % (20) | 6,7 % (3) | 51,1 % (23) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 727 slumpvis utvalda av 4 692 huvudkontorsverifierade organisationer (1 727 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerad delgrupp/tjänsterad i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `968e49bfc04809c7945cad2b`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (1 168 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (142 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 1 727):** Microsoft 365: 70,8 % (1 223) · Other Third-Party MX: 7,9 % (136) · Google Workspace: 6,6 % (114) · No MX: 5,6 % (97) · Nordic/Managed Webhost: 5,1 % (88) · Cloud Email Security Gateway: 2,3 % (39) · Self-Hosted Domain MX: 1,7 % (30).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (694 av 1 688 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (30,2 %, 395 av 1 310). Jämförelse: *Webbmejl & Exchange* har 41,0 % med hybrid ML-KEM (9,4 % äldre TLS ≤ 1.2), medan övriga 915 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 39,5 % med hybrid ML-KEM (20,8 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Södra Sverige — 2026-12-14.
- https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
