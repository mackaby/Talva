# Postkvantskydd i Sydsverige (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Sydsverige (`SE22`, `se22-sydsverige`)
- **Release ID:** `se22-sydsverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:45:17Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se22-sydsverige/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Sydsverige. 172 av 273 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 62,5 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 175 av 526 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **57,7 %** med hybrid ML-KEM / **42,3 %** utan hybrid ML-KEM. Observerat i urvalet: 301 med hybrid ML-KEM, 196 klassisk TLS 1.3 (36,8 %), 29 äldre TLS ≤ 1.2 (5,5 %) av 526 nåbara hemsidor (551 i urvalet, 25 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **37,5 %** med hybrid ML-KEM / **62,5 %** utan hybrid ML-KEM. Observerat i urvalet: 101 med hybrid ML-KEM, 115 klassisk TLS 1.3 (40,8 %), 57 äldre TLS ≤ 1.2 (21,8 %) av 273 nåbara egenhostade digitala tjänster hos 175 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +20,2 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 526 | 57,7 % (301) | 36,8 % (196) | 5,5 % (29) | 42,3 % (225) |
| Digitala tjänster (egenhostade subdomäner) | 273 | 37,5 % (101) | 40,8 % (115) | 21,8 % (57) | 62,5 % (172) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 42,3 % utan hybrid ML-KEM (95% CI: 38,6 % – 46,0 %, ±3.7 pp) / 57,7 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 62,5 % utan hybrid ML-KEM (95% CI: 55,9 % – 69,1 %, ±6.6 pp) / 37,5 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 62,0 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 22 | 40,9 % (9) | 36,4 % (8) | 22,7 % (5) | 59,1 % (13) |
| Portaler & e-tjänster | 44 | 31,8 % (14) | 36,4 % (16) | 31,8 % (14) | 68,2 % (30) |
| API:er & applikationer | 40 | 57,5 % (23) | 30,0 % (12) | 12,5 % (5) | 42,5 % (17) |
| VPN & fjärråtkomst | 47 | 21,3 % (10) | 46,8 % (22) | 31,9 % (15) | 78,7 % (37) |
| Webbmejl & Exchange | 120 | 37,5 % (45) | 47,5 % (57) | 15,0 % (18) | 62,5 % (75) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 24 | 75,0 % (18) | 16,7 % (4) | 8,3 % (2) | 25,0 % (6) |
| Storbolag / enterprise (Digitala tjänster) | 17 | 64,7 % (11) | 29,4 % (5) | 5,9 % (1) | 35,3 % (6) |
| Små & medelstora företag (SMF) (Hemsidor) | 457 | 56,9 % (260) | 38,3 % (175) | 4,8 % (22) | 43,1 % (197) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 232 | 35,8 % (83) | 42,7 % (99) | 21,6 % (50) | 64,2 % (149) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 45 | 51,1 % (23) | 37,8 % (17) | 11,1 % (5) | 48,9 % (22) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 24 | 29,2 % (7) | 45,8 % (11) | 25,0 % (6) | 70,8 % (17) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 24 | 54,2 % (13) | 29,2 % (7) | 16,7 % (4) | 45,8 % (11) |
| Offentlig sektor & kommuner (Digitala tjänster) | 21 | 23,8 % (5) | 47,6 % (10) | 28,6 % (6) | 76,2 % (16) |
| Sjukvård & life science (Hemsidor) | 42 | 52,4 % (22) | 45,2 % (19) | 2,4 % (1) | 47,6 % (20) |
| Sjukvård & life science (Digitala tjänster) | 26 | 26,9 % (7) | 65,4 % (17) | 7,7 % (2) | 73,1 % (19) |
| Bank, finans & försäkring (Hemsidor) | 16 | 43,8 % (7) | 43,8 % (7) | 12,5 % (2) | 56,3 % (9) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 423 | 58,9 % (249) | 36,2 % (153) | 5,0 % (21) | 41,1 % (174) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 216 | 38,0 % (82) | 39,8 % (86) | 22,2 % (48) | 62,0 % (134) |
| Utbildning & forskning (Hemsidor) | 21 | 47,6 % (10) | 47,6 % (10) | 4,8 % (1) | 52,4 % (11) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 551 slumpvis utvalda av 1 968 huvudkontorsverifierade organisationer (551 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (2 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `1b856a02cddb9886b04804b4`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (175 av 526 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (44,0 %, 120 av 273). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 37,5 % med hybrid ML-KEM (15,0 % äldre TLS ≤ 1.2), medan övriga 153 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 36,6 % med hybrid ML-KEM (25,5 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Sydsverige — 2026-12-13.
- https://talva.dev/pqc-index/se22-sydsverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
