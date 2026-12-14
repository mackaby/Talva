# Postkvantskydd i Östra Sverige (2026-12-13)

> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.

## Metadata & källor
- **Region:** Östra Sverige (`SE1`, `se1-ostra-sverige`)
- **Release ID:** `se1-ostra-sverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:34Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-13
- **AI-version (Markdown):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan postkvantskydd)

Den 13 december 2026 testade Talva Research anslutningar i Östra Sverige. 478 av 785 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 53,7 %.

- **Hemsidor (publik huvudsida)** (viktad skattning): **65,1 %** med hybrid ML-KEM / **34,9 %** utan hybrid ML-KEM. Observerat i urvalet: 899 med hybrid ML-KEM, 504 klassisk TLS 1.3 (29,2 %), 90 äldre TLS ≤ 1.2 (5,7 %) av 1 493 nåbara hemsidor (1 532 i urvalet, 39 ej nåbara).
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)** (viktad skattning): **46,3 %** med hybrid ML-KEM / **53,7 %** utan hybrid ML-KEM. Observerat i urvalet: 307 med hybrid ML-KEM, 346 klassisk TLS 1.3 (37,5 %), 132 äldre TLS ≤ 1.2 (16,2 %) av 785 nåbara digitala tjänster hos 478 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +18,8 procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 493 | 65,1 % (899) | 29,2 % (504) | 5,7 % (90) | 34,9 % (594) |
| Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) | 785 | 46,3 % (307) | 37,5 % (346) | 16,2 % (132) | 53,7 % (478) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (publik huvudsida) (viktad skattning):** 34,9 % utan hybrid ML-KEM (95% CI: 31,6 % – 38,2 %, ±3.3 pp) / 65,1 % med hybrid ML-KEM.
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) (klusterrobust viktad skattning):** 53,7 % utan hybrid ML-KEM (95% CI: 48,0 % – 59,4 %, ±5.7 pp) / 46,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 50,0 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (digitala tjänster i urvalet)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 72 | 54,2 % (39) | 25,0 % (18) | 20,8 % (15) | 45,8 % (33) |
| Portaler & e-tjänster | 111 | 30,6 % (34) | 44,1 % (49) | 25,2 % (28) | 69,4 % (77) |
| API:er & applikationer | 146 | 44,5 % (65) | 36,3 % (53) | 19,2 % (28) | 55,5 % (81) |
| VPN & fjärråtkomst | 109 | 20,2 % (22) | 47,7 % (52) | 32,1 % (35) | 79,8 % (87) |
| Webbmejl & Exchange | 347 | 42,4 % (147) | 50,1 % (174) | 7,5 % (26) | 57,6 % (200) |

## Uppdelning per organisationstyp (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor (publik huvudsida)) | 52 | 53,8 % (28) | 32,7 % (17) | 13,5 % (7) | 46,2 % (24) |
| Storbolag / enterprise (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 48 | 16,7 % (8) | 60,4 % (29) | 22,9 % (11) | 83,3 % (40) |
| Små & medelstora företag (SMF) (Hemsidor (publik huvudsida)) | 1 293 | 60,2 % (779) | 33,9 % (438) | 5,9 % (76) | 39,8 % (514) |
| Små & medelstora företag (SMF) (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 612 | 42,8 % (262) | 42,8 % (262) | 14,4 % (88) | 57,2 % (350) |
| Offentlig sektor, utbildning & forskning (Hemsidor (publik huvudsida)) | 148 | 62,2 % (92) | 33,1 % (49) | 4,7 % (7) | 37,8 % (56) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 125 | 29,6 % (37) | 44,0 % (55) | 26,4 % (33) | 70,4 % (88) |

## Uppdelning per bransch (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor (publik huvudsida)) | 71 | 64,8 % (46) | 31,0 % (22) | 4,2 % (3) | 35,2 % (25) |
| Offentlig sektor & kommuner (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 83 | 22,9 % (19) | 42,2 % (35) | 34,9 % (29) | 77,1 % (64) |
| Sjukvård & life science (Hemsidor (publik huvudsida)) | 99 | 48,5 % (48) | 45,5 % (45) | 6,1 % (6) | 51,5 % (51) |
| Sjukvård & life science (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 40 | 35,0 % (14) | 47,5 % (19) | 17,5 % (7) | 65,0 % (26) |
| Bank, finans & försäkring (Hemsidor (publik huvudsida)) | 42 | 69,0 % (29) | 21,4 % (9) | 9,5 % (4) | 31,0 % (13) |
| Bank, finans & försäkring (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 29 | 37,9 % (11) | 31,0 % (9) | 31,0 % (9) | 62,1 % (18) |
| Teknik & industri (Hemsidor (publik huvudsida)) | 1 204 | 60,6 % (730) | 33,3 % (401) | 6,1 % (73) | 39,4 % (474) |
| Teknik & industri (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 591 | 41,5 % (245) | 44,5 % (263) | 14,0 % (83) | 58,5 % (346) |
| Utbildning & forskning (Hemsidor (publik huvudsida)) | 77 | 59,7 % (46) | 35,1 % (27) | 5,2 % (4) | 40,3 % (31) |
| Utbildning & forskning (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 42 | 42,9 % (18) | 47,6 % (20) | 9,5 % (4) | 57,1 % (24) |

## Urval, metod & anonymitet
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 532 slumpvis utvalda av 7 722 huvudkontorsverifierade organisationer (1 532 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `121749a024108c2ca89c6ddd`

## Viktiga tekniska nyanser för journalister
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.
- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.

## Förslag på frågor du kan ställa till din AI
1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i Östra Sverige, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?
2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i Östra Sverige utan överdrifter.
3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?
4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?

## Källhänvisning & Om Talva
- Källa: Talva Research, Postkvantindex för Östra Sverige — 2026-12-13.
- https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
