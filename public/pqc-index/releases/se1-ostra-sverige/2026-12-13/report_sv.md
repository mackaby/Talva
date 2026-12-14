# Postkvantskydd i Östra Sverige (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Östra Sverige (`SE1`, `se1-ostra-sverige`)
- **Release ID:** `se1-ostra-sverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:34Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Östra Sverige. 478 av 785 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 53,7 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 478 av 1 493 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **65,1 %** med hybrid ML-KEM / **34,9 %** utan hybrid ML-KEM. Observerat i urvalet: 899 med hybrid ML-KEM, 504 klassisk TLS 1.3 (29,2 %), 90 äldre TLS ≤ 1.2 (5,7 %) av 1 493 nåbara hemsidor (1 532 i urvalet, 39 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **46,3 %** med hybrid ML-KEM / **53,7 %** utan hybrid ML-KEM. Observerat i urvalet: 307 med hybrid ML-KEM, 346 klassisk TLS 1.3 (37,5 %), 132 äldre TLS ≤ 1.2 (16,2 %) av 785 nåbara egenhostade digitala tjänster hos 478 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +18,8 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 493 | 65,1 % (899) | 29,2 % (504) | 5,7 % (90) | 34,9 % (594) |
| Digitala tjänster (egenhostade subdomäner) | 785 | 46,3 % (307) | 37,5 % (346) | 16,2 % (132) | 53,7 % (478) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 34,9 % utan hybrid ML-KEM (95% CI: 31,6 % – 38,2 %, ±3.3 pp) / 65,1 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 53,7 % utan hybrid ML-KEM (95% CI: 48,0 % – 59,4 %, ±5.7 pp) / 46,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 50,0 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 72 | 54,2 % (39) | 25,0 % (18) | 20,8 % (15) | 45,8 % (33) |
| Portaler & e-tjänster | 111 | 30,6 % (34) | 44,1 % (49) | 25,2 % (28) | 69,4 % (77) |
| API:er & applikationer | 146 | 44,5 % (65) | 36,3 % (53) | 19,2 % (28) | 55,5 % (81) |
| VPN & fjärråtkomst | 109 | 20,2 % (22) | 47,7 % (52) | 32,1 % (35) | 79,8 % (87) |
| Webbmejl & Exchange | 347 | 42,4 % (147) | 50,1 % (174) | 7,5 % (26) | 57,6 % (200) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 52 | 53,8 % (28) | 32,7 % (17) | 13,5 % (7) | 46,2 % (24) |
| Storbolag / enterprise (Digitala tjänster) | 48 | 16,7 % (8) | 60,4 % (29) | 22,9 % (11) | 83,3 % (40) |
| Små & medelstora företag (SMF) (Hemsidor) | 1 293 | 60,2 % (779) | 33,9 % (438) | 5,9 % (76) | 39,8 % (514) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 612 | 42,8 % (262) | 42,8 % (262) | 14,4 % (88) | 57,2 % (350) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 148 | 62,2 % (92) | 33,1 % (49) | 4,7 % (7) | 37,8 % (56) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 125 | 29,6 % (37) | 44,0 % (55) | 26,4 % (33) | 70,4 % (88) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 407, portaler n = 375, offentlig sektor n = 283, storbolag n = 121), se riksrapporten för Sverige (`se-sweden`, n = 4 068): https://talva.dev/pqc-index/se-sweden/2026-12-13.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 71 | 64,8 % (46) | 31,0 % (22) | 4,2 % (3) | 35,2 % (25) |
| Offentlig sektor & kommuner (Digitala tjänster) | 83 | 22,9 % (19) | 42,2 % (35) | 34,9 % (29) | 77,1 % (64) |
| Sjukvård & life science (Hemsidor) | 99 | 48,5 % (48) | 45,5 % (45) | 6,1 % (6) | 51,5 % (51) |
| Sjukvård & life science (Digitala tjänster) | 40 | 35,0 % (14) | 47,5 % (19) | 17,5 % (7) | 65,0 % (26) |
| Bank, finans & försäkring (Hemsidor) | 42 | 69,0 % (29) | 21,4 % (9) | 9,5 % (4) | 31,0 % (13) |
| Bank, finans & försäkring (Digitala tjänster) | 29 | 37,9 % (11) | 31,0 % (9) | 31,0 % (9) | 62,1 % (18) |
| Teknik, industri & övriga branscher (Hemsidor) | 1 204 | 60,6 % (730) | 33,3 % (401) | 6,1 % (73) | 39,4 % (474) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 591 | 41,5 % (245) | 44,5 % (263) | 14,0 % (83) | 58,5 % (346) |
| Utbildning & forskning (Hemsidor) | 77 | 59,7 % (46) | 35,1 % (27) | 5,2 % (4) | 40,3 % (31) |
| Utbildning & forskning (Digitala tjänster) | 42 | 42,9 % (18) | 47,6 % (20) | 9,5 % (4) | 57,1 % (24) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 532 slumpvis utvalda av 7 722 huvudkontorsverifierade organisationer (1 532 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `121749a024108c2ca89c6ddd`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (478 av 1 493 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (44,2 %, 347 av 785). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 42,4 % med hybrid ML-KEM (7,5 % äldre TLS ≤ 1.2), medan övriga 438 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 36,5 % med hybrid ML-KEM (24,2 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Östra Sverige — 2026-12-13.
- https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
