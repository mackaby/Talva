# Postkvantskydd i Stockholms län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Stockholms län (`SE110`, `se110-stockholms-lan`)
- **Release ID:** `se110-stockholms-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T09:31:31Z`)
- **Metod:** v3 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Stockholms län. 205 av 422 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 48,6 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 207 av 485 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **67,6 %** med hybrid ML-KEM / **32,4 %** utan hybrid ML-KEM. Observerat i urvalet: 328 med hybrid ML-KEM, 127 klassisk TLS 1.3 (26,2 %), 30 äldre TLS ≤ 1.2 (6,2 %) av 485 nåbara hemsidor (500 i urvalet, 15 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **51,4 %** med hybrid ML-KEM / **48,6 %** utan hybrid ML-KEM. Observerat i urvalet: 217 med hybrid ML-KEM, 140 klassisk TLS 1.3 (33,2 %), 65 äldre TLS ≤ 1.2 (15,4 %) av 422 nåbara egenhostade digitala tjänster hos 207 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +16,2 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 485 | 67,6 % (328) | 26,2 % (127) | 6,2 % (30) | 32,4 % (157) |
| Digitala tjänster (egenhostade subdomäner) | 422 | 51,4 % (217) | 33,2 % (140) | 15,4 % (65) | 48,6 % (205) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 32,4 % utan hybrid ML-KEM (95% CI: 28,4 % – 36,4 %, ±4.0 pp) / 67,6 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 48,6 % utan hybrid ML-KEM (95% CI: 43,0 % – 54,2 %, ±5.6 pp) / 51,4 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 38,2 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 36 | 63,9 % (23) | 16,7 % (6) | 19,4 % (7) | 36,1 % (13) |
| Portaler & e-tjänster | 107 | 60,7 % (65) | 26,2 % (28) | 13,1 % (14) | 39,3 % (42) |
| API:er & applikationer | 110 | 58,2 % (64) | 25,5 % (28) | 16,4 % (18) | 41,8 % (46) |
| VPN & fjärråtkomst | 47 | 23,4 % (11) | 40,4 % (19) | 36,2 % (17) | 76,6 % (36) |
| Webbmejl & Exchange | 122 | 44,3 % (54) | 48,4 % (59) | 7,4 % (9) | 55,7 % (68) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 31 | 54,8 % (17) | 32,3 % (10) | 12,9 % (4) | 45,2 % (14) |
| Storbolag / enterprise (Digitala tjänster) | 41 | 46,3 % (19) | 29,3 % (12) | 24,4 % (10) | 53,7 % (22) |
| Små & medelstora företag (SMF) (Hemsidor) | 405 | 68,1 % (276) | 25,9 % (105) | 5,9 % (24) | 31,9 % (129) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 311 | 54,7 % (170) | 31,5 % (98) | 13,8 % (43) | 45,3 % (141) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 49 | 71,4 % (35) | 24,5 % (12) | 4,1 % (2) | 28,6 % (14) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 70 | 40,0 % (28) | 42,9 % (30) | 17,1 % (12) | 60,0 % (42) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 542, portaler n = 843, API:er n = 500, inloggning n = 279), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 29 | 79,3 % (23) | 13,8 % (4) | 6,9 % (2) | 20,7 % (6) |
| Offentlig sektor & kommuner (Digitala tjänster) | 57 | 35,1 % (20) | 45,6 % (26) | 19,3 % (11) | 64,9 % (37) |
| Sjukvård & life science (Hemsidor) | 31 | 77,4 % (24) | 19,4 % (6) | 3,2 % (1) | 22,6 % (7) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Bank, finans & försäkring (Hemsidor) | 18 | 94,4 % (17) | 5,6 % (1) | 0,0 % (0) | 5,6 % (1) |
| Bank, finans & försäkring (Digitala tjänster) | 27 | 44,4 % (12) | 37,0 % (10) | 18,5 % (5) | 55,6 % (15) |
| Teknik, industri & övriga branscher (Hemsidor) | 387 | 65,1 % (252) | 27,9 % (108) | 7,0 % (27) | 34,9 % (135) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 312 | 53,8 % (168) | 30,8 % (96) | 15,4 % (48) | 46,2 % (144) |
| Utbildning & forskning (Hemsidor) | 20 | 60,0 % (12) | 40,0 % (8) | 0,0 % (0) | 40,0 % (8) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 slumpvis utvalda av 6 239 huvudkontorsverifierade organisationer (500 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (2 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `7ec55d16bb633ae825be579f`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (385 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (37 nåbara slutpunkter).
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 60,8 % (304) · Google Workspace: 17,2 % (86) · Other Third-Party MX: 6,8 % (34) · Nordic/Managed Webhost: 5,6 % (28) · No MX: 5,0 % (25) · Self-Hosted Domain MX: 2,8 % (14) · Cloud Email Security Gateway: 1,8 % (9).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (207 av 485 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (28,9 %, 122 av 422). Jämförelse: *Webbmejl & Exchange* har 44,3 % med hybrid ML-KEM (7,4 % äldre TLS ≤ 1.2), medan övriga 300 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 54,3 % med hybrid ML-KEM (18,7 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Stockholms län — 2026-12-14.
- https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-14
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
