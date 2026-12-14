# Postkvantskydd i Norra Sverige (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Norra Sverige (`SE3`, `se3-norra-sverige`)
- **Release ID:** `se3-norra-sverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:22Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se3-norra-sverige/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Norra Sverige. 344 av 507 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 67,9 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 292 av 789 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **58,5 %** med hybrid ML-KEM / **41,5 %** utan hybrid ML-KEM. Observerat i urvalet: 462 med hybrid ML-KEM, 281 klassisk TLS 1.3 (35,6 %), 46 äldre TLS ≤ 1.2 (5,8 %) av 789 nåbara hemsidor (809 i urvalet, 20 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **32,1 %** med hybrid ML-KEM / **67,9 %** utan hybrid ML-KEM. Observerat i urvalet: 163 med hybrid ML-KEM, 233 klassisk TLS 1.3 (46,0 %), 111 äldre TLS ≤ 1.2 (21,9 %) av 507 nåbara egenhostade digitala tjänster hos 292 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +26,4 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 789 | 58,5 % (462) | 35,6 % (281) | 5,8 % (46) | 41,5 % (327) |
| Digitala tjänster (egenhostade subdomäner) | 507 | 32,1 % (163) | 46,0 % (233) | 21,9 % (111) | 67,9 % (344) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 41,5 % utan hybrid ML-KEM (95% CI: 39,6 % – 43,4 %, ±1.9 pp) / 58,5 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 67,9 % utan hybrid ML-KEM (95% CI: 65,1 % – 70,7 %, ±2.8 pp) / 32,1 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 61,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 41 | 36,6 % (15) | 41,5 % (17) | 22,0 % (9) | 63,4 % (26) |
| Portaler & e-tjänster | 107 | 23,4 % (25) | 46,7 % (50) | 29,9 % (32) | 76,6 % (82) |
| API:er & applikationer | 51 | 39,2 % (20) | 45,1 % (23) | 15,7 % (8) | 60,8 % (31) |
| VPN & fjärråtkomst | 110 | 20,9 % (23) | 52,7 % (58) | 26,4 % (29) | 79,1 % (87) |
| Webbmejl & Exchange | 198 | 40,4 % (80) | 42,9 % (85) | 16,7 % (33) | 59,6 % (118) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 19 | 57,9 % (11) | 36,8 % (7) | 5,3 % (1) | 42,1 % (8) |
| Storbolag / enterprise (Digitala tjänster) | 23 | 34,8 % (8) | 39,1 % (9) | 26,1 % (6) | 65,2 % (15) |
| Små & medelstora företag (SMF) (Hemsidor) | 667 | 58,8 % (392) | 35,5 % (237) | 5,7 % (38) | 41,2 % (275) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 355 | 37,2 % (132) | 45,4 % (161) | 17,5 % (62) | 62,8 % (223) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 103 | 57,3 % (59) | 35,9 % (37) | 6,8 % (7) | 42,7 % (44) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 129 | 17,8 % (23) | 48,8 % (63) | 33,3 % (43) | 82,2 % (106) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 64 | 56,3 % (36) | 37,5 % (24) | 6,3 % (4) | 43,8 % (28) |
| Offentlig sektor & kommuner (Digitala tjänster) | 101 | 10,9 % (11) | 52,5 % (53) | 36,6 % (37) | 89,1 % (90) |
| Sjukvård & life science (Hemsidor) | 41 | 51,2 % (21) | 41,5 % (17) | 7,3 % (3) | 48,8 % (20) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Bank, finans & försäkring (Hemsidor) | 22 | 77,3 % (17) | 18,2 % (4) | 4,5 % (1) | 22,7 % (5) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 623 | 58,6 % (365) | 35,8 % (223) | 5,6 % (35) | 41,4 % (258) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 353 | 37,4 % (132) | 46,5 % (164) | 16,1 % (57) | 62,6 % (221) |
| Utbildning & forskning (Hemsidor) | 39 | 59,0 % (23) | 33,3 % (13) | 7,7 % (3) | 41,0 % (16) |
| Utbildning & forskning (Digitala tjänster) | 28 | 42,9 % (12) | 35,7 % (10) | 21,4 % (6) | 57,1 % (16) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 809 slumpvis utvalda av 1 167 huvudkontorsverifierade organisationer (809 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (2 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `710b47a9c3b23198a3221145`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (292 av 789 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (39,1 %, 198 av 507). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 40,4 % med hybrid ML-KEM (16,7 % äldre TLS ≤ 1.2), medan övriga 309 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 26,9 % med hybrid ML-KEM (25,2 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Norra Sverige — 2026-12-13.
- https://talva.dev/pqc-index/se3-norra-sverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
