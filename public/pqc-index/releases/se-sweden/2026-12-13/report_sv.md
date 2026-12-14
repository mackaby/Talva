# Postkvantskydd i Sverige (2026-12-13)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Sverige (`SE`, `se-sweden`)
- **Release ID:** `se-sweden/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:45:17Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se-sweden/2026-12-13
- **Markdown-version:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 13 december 2026 testade Talva Research anslutningar i Sverige. 1 442 av 2 233 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 58,8 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **egenhostade tjänster på organisationens egen domän** (upptäckta hos 1 351 av 3 952 organisationer med nåbar hemsida), inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **62,5 %** med hybrid ML-KEM / **37,5 %** utan hybrid ML-KEM. Observerat i urvalet: 2 338 med hybrid ML-KEM, 1 391 klassisk TLS 1.3 (32,0 %), 223 äldre TLS ≤ 1.2 (5,5 %) av 3 952 nåbara hemsidor (4 068 i urvalet, 116 ej nåbara).
- **Digitala tjänster (egenhostade subdomäner)** (viktad skattning): **41,2 %** med hybrid ML-KEM / **58,8 %** utan hybrid ML-KEM. Observerat i urvalet: 791 med hybrid ML-KEM, 996 klassisk TLS 1.3 (40,5 %), 446 äldre TLS ≤ 1.2 (18,4 %) av 2 233 nåbara egenhostade digitala tjänster hos 1 351 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +21,3 procentenheter högre andel utan hybrid ML-KEM på egenhostade digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 3 952 | 62,5 % (2 338) | 32,0 % (1 391) | 5,5 % (223) | 37,5 % (1 614) |
| Digitala tjänster (egenhostade subdomäner) | 2 233 | 41,2 % (791) | 40,5 % (996) | 18,4 % (446) | 58,8 % (1 442) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 37,5 % utan hybrid ML-KEM (95% CI: 35,5 % – 39,5 %, ±2.0 pp) / 62,5 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 58,8 % utan hybrid ML-KEM (95% CI: 55,4 % – 62,2 %, ±3.4 pp) / 41,2 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 55,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter).*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 182 | 42,3 % (77) | 34,1 % (62) | 23,6 % (43) | 57,7 % (105) |
| Portaler & e-tjänster | 375 | 26,9 % (101) | 43,2 % (162) | 29,9 % (112) | 73,1 % (274) |
| API:er & applikationer | 334 | 44,3 % (148) | 38,3 % (128) | 17,4 % (58) | 55,7 % (186) |
| VPN & fjärråtkomst | 407 | 20,1 % (82) | 49,6 % (202) | 30,2 % (123) | 79,9 % (325) |
| Webbmejl & Exchange | 935 | 41,0 % (383) | 47,3 % (442) | 11,8 % (110) | 59,0 % (552) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter).*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 140 | 58,6 % (82) | 31,4 % (44) | 10,0 % (14) | 41,4 % (58) |
| Storbolag / enterprise (Digitala tjänster) | 121 | 31,4 % (38) | 49,6 % (60) | 19,0 % (23) | 68,6 % (83) |
| Små & medelstora företag (SMF) (Hemsidor) | 3 411 | 59,3 % (2 024) | 35,3 % (1 204) | 5,4 % (183) | 40,7 % (1 387) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 1 735 | 38,3 % (665) | 44,4 % (771) | 17,2 % (299) | 61,7 % (1 070) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 401 | 57,9 % (232) | 35,7 % (143) | 6,5 % (26) | 42,1 % (169) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 377 | 23,3 % (88) | 43,8 % (165) | 32,9 % (124) | 76,7 % (289) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter).*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 224 | 57,6 % (129) | 34,8 % (78) | 7,6 % (17) | 42,4 % (95) |
| Offentlig sektor & kommuner (Digitala tjänster) | 283 | 17,3 % (49) | 43,5 % (123) | 39,2 % (111) | 82,7 % (234) |
| Sjukvård & life science (Hemsidor) | 235 | 51,5 % (121) | 43,8 % (103) | 4,7 % (11) | 48,5 % (114) |
| Sjukvård & life science (Digitala tjänster) | 98 | 34,7 % (34) | 49,0 % (48) | 16,3 % (16) | 65,3 % (64) |
| Bank, finans & försäkring (Hemsidor) | 107 | 63,6 % (68) | 29,0 % (31) | 7,5 % (8) | 36,4 % (39) |
| Bank, finans & försäkring (Digitala tjänster) | 51 | 41,2 % (21) | 27,5 % (14) | 31,4 % (16) | 58,8 % (30) |
| Teknik, industri & övriga branscher (Hemsidor) | 3 209 | 59,7 % (1 917) | 34,7 % (1 114) | 5,5 % (178) | 40,3 % (1 292) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 1 707 | 38,0 % (648) | 45,0 % (769) | 17,0 % (290) | 62,0 % (1 059) |
| Utbildning & forskning (Hemsidor) | 177 | 58,2 % (103) | 36,7 % (65) | 5,1 % (9) | 41,8 % (74) |
| Utbildning & forskning (Digitala tjänster) | 94 | 41,5 % (39) | 44,7 % (42) | 13,8 % (13) | 58,5 % (55) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 4 068 slumpvis utvalda av 13 581 huvudkontorsverifierade organisationer (4 068 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `9fa29b78613f9aa6449254c8`

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot egenhostad drift):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (1 351 av 3 952 med nåbar hemsida) — lagret mäter specifikt **egenhostade eller domänbundna tjänster**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta egenhostade slutpunkter. I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (41,9 %, 935 av 2 233). Webbmejl drar dock inte ned snittet: *Webbmejl & Exchange* har 41,0 % med hybrid ML-KEM (11,8 % äldre TLS ≤ 1.2), medan övriga 1 298 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 31,4 % med hybrid ML-KEM (25,9 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Registerålder och branschkategorier:** Företagsregistret från BigPicture (Q4 2023) används som domän- och branschkoppling och dubbelverifieras mot aktuella **Overture Maps Places (2026-11-18.0)** för att bekräfta aktiv fysisk närvaro; bolag grundade efter Q4 2023 är dock underrepresenterade. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källhänvisning & kommersiell upplysning
- Källa: Talva Research, Postkvantindex för Sverige — 2026-12-13.
- https://talva.dev/pqc-index/se-sweden/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
