# Postkvantskydd i Västra Götalands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Västra Götalands län (`SE232`, `se232-vastra-gotalands-lan`)
- **Release ID:** `se232-vastra-gotalands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:23Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Västra Götalands län. 253 av 427 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 59,2 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 213 av 495 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **63,2 %** med hybrid ML-KEM / **36,8 %** utan hybrid ML-KEM. Observerat i urvalet: 313 med hybrid ML-KEM, 149 klassisk TLS 1.3 (30,1 %), 33 äldre TLS ≤ 1.2 (6,7 %) av 495 nåbara hemsidor (500 i urvalet, 5 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **40,8 %** med hybrid ML-KEM / **59,2 %** utan hybrid ML-KEM. Observerat i urvalet: 174 med hybrid ML-KEM, 194 klassisk TLS 1.3 (45,4 %), 59 äldre TLS ≤ 1.2 (13,8 %) av 427 nåbara egenhostade digitala tjänster hos 213 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +22,4 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 495 | 63,2 % (313) | 30,1 % (149) | 6,7 % (33) | 36,8 % (182) |
| Digitala tjänster (egenhostade subdomäner) | 427 | 40,8 % (174) | 45,4 % (194) | 13,8 % (59) | 59,2 % (253) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 36,8 % utan hybrid ML-KEM (95% CI: 33,2 % – 40,4 %, ±3.6 pp) / 63,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 59,2 % utan hybrid ML-KEM (95% CI: 53,9 % – 64,5 %, ±5.3 pp) / 40,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 48,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 35 | 48,6 % (17) | 28,6 % (10) | 22,9 % (8) | 51,4 % (18) |
| Portaler & e-tjänster | 122 | 47,5 % (58) | 42,6 % (52) | 9,8 % (12) | 52,5 % (64) |
| API:er & applikationer | 73 | 53,4 % (39) | 28,8 % (21) | 17,8 % (13) | 46,6 % (34) |
| VPN & fjärråtkomst | 72 | 13,9 % (10) | 54,2 % (39) | 31,9 % (23) | 86,1 % (62) |
| Webbmejl & Exchange | 125 | 40,0 % (50) | 57,6 % (72) | 2,4 % (3) | 60,0 % (75) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 23 | 65,2 % (15) | 26,1 % (6) | 8,7 % (2) | 34,8 % (8) |
| Storbolag / enterprise (Digitala tjänster) | 36 | 36,1 % (13) | 58,3 % (21) | 5,6 % (2) | 63,9 % (23) |
| Små & medelstora företag (SMF) (Hemsidor) | 427 | 63,0 % (269) | 30,2 % (129) | 6,8 % (29) | 37,0 % (158) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 324 | 41,7 % (135) | 44,8 % (145) | 13,6 % (44) | 58,3 % (189) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 45 | 64,4 % (29) | 31,1 % (14) | 4,4 % (2) | 35,6 % (16) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 67 | 38,8 % (26) | 41,8 % (28) | 19,4 % (13) | 61,2 % (41) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 27 | 63,0 % (17) | 33,3 % (9) | 3,7 % (1) | 37,0 % (10) |
| Offentlig sektor & kommuner (Digitala tjänster) | 49 | 32,7 % (16) | 44,9 % (22) | 22,4 % (11) | 67,3 % (33) |
| Sjukvård & life science (Hemsidor) | 32 | 59,4 % (19) | 40,6 % (13) | 0,0 % (0) | 40,6 % (13) |
| Sjukvård & life science (Digitala tjänster) | 28 | 50,0 % (14) | 42,9 % (12) | 7,1 % (2) | 50,0 % (14) |
| Teknik, industri & övriga branscher (Hemsidor) | 405 | 63,7 % (258) | 28,6 % (116) | 7,7 % (31) | 36,3 % (147) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 327 | 40,4 % (132) | 46,5 % (152) | 13,1 % (43) | 59,6 % (195) |
| Utbildning & forskning (Hemsidor) | 18 | 66,7 % (12) | 27,8 % (5) | 5,6 % (1) | 33,3 % (6) |
| Utbildning & forskning (Digitala tjänster) | 18 | 55,6 % (10) | 33,3 % (6) | 11,1 % (2) | 44,4 % (8) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 slumpvis utvalda av 1 748 huvudkontorsverifierade organisationer (500 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerad delgrupp/tjänsterad i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `6fa6c64679207b8a2991e68d`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (384 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (43 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 71,6 % (358) · Google Workspace: 7,8 % (39) · No MX: 6,0 % (30) · Other Third-Party MX: 5,6 % (28) · Nordic/Managed Webhost: 3,6 % (18) · Cloud Email Security Gateway: 3,6 % (18) · Self-Hosted Domain MX: 1,8 % (9).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (213 av 495 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (29,3 %, 125 av 427). Jämförelse: *Webbmejl & Exchange* har 40,0 % med hybrid ML-KEM (2,4 % äldre TLS ≤ 1.2), medan övriga 302 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 41,1 % med hybrid ML-KEM (18,5 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Västra Götalands län — 2026-12-14.
- https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
