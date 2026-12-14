# Postkvantskydd i Västra Götalands län (2026-12-13)

> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.

## Metadata & källor
- **Region:** Västra Götalands län (`SE232`, `se232-vastra-gotalands-lan`)
- **Release ID:** `se232-vastra-gotalands-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:38Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-13
- **AI-version (Markdown):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan postkvantskydd)

Den 13 december 2026 testade Talva Research anslutningar i Västra Götalands län. 175 av 277 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 63,2 %.

- **Hemsidor (publik huvudsida)** (viktad skattning): **62,2 %** med hybrid ML-KEM / **37,8 %** utan hybrid ML-KEM. Observerat i urvalet: 304 med hybrid ML-KEM, 164 klassisk TLS 1.3 (33,5 %), 21 äldre TLS ≤ 1.2 (4,3 %) av 489 nåbara hemsidor (500 i urvalet, 11 ej nåbara).
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)** (viktad skattning): **36,8 %** med hybrid ML-KEM / **63,2 %** utan hybrid ML-KEM. Observerat i urvalet: 102 med hybrid ML-KEM, 127 klassisk TLS 1.3 (45,8 %), 48 äldre TLS ≤ 1.2 (17,3 %) av 277 nåbara digitala tjänster hos 172 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +25,4 procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 489 | 62,2 % (304) | 33,5 % (164) | 4,3 % (21) | 37,8 % (185) |
| Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) | 277 | 36,8 % (102) | 45,8 % (127) | 17,3 % (48) | 63,2 % (175) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (publik huvudsida) (viktad skattning):** 37,8 % utan hybrid ML-KEM (95% CI: 34,2 % – 41,4 %, ±3.6 pp) / 62,2 % med hybrid ML-KEM.
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) (klusterrobust viktad skattning):** 63,2 % utan hybrid ML-KEM (95% CI: 57,1 % – 69,3 %, ±6.1 pp) / 36,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 62,2 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (digitala tjänster i urvalet)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 17 | 52,9 % (9) | 29,4 % (5) | 17,6 % (3) | 47,1 % (8) |
| Portaler & e-tjänster | 38 | 34,2 % (13) | 44,7 % (17) | 21,1 % (8) | 65,8 % (25) |
| API:er & applikationer | 43 | 48,8 % (21) | 39,5 % (17) | 11,6 % (5) | 51,2 % (22) |
| VPN & fjärråtkomst | 47 | 6,4 % (3) | 53,2 % (25) | 40,4 % (19) | 93,6 % (44) |
| Webbmejl & Exchange | 132 | 42,4 % (56) | 47,7 % (63) | 9,8 % (13) | 57,6 % (76) |

## Uppdelning per organisationstyp (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor (publik huvudsida)) | 23 | 47,8 % (11) | 43,5 % (10) | 8,7 % (2) | 52,2 % (12) |
| Storbolag / enterprise (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 17 | 23,5 % (4) | 58,8 % (10) | 17,6 % (3) | 76,5 % (13) |
| Små & medelstora företag (SMF) (Hemsidor (publik huvudsida)) | 420 | 64,0 % (269) | 32,1 % (135) | 3,8 % (16) | 36,0 % (151) |
| Små & medelstora företag (SMF) (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 225 | 36,9 % (83) | 46,7 % (105) | 16,4 % (37) | 63,1 % (142) |
| Offentlig sektor, utbildning & forskning (Hemsidor (publik huvudsida)) | 46 | 52,2 % (24) | 41,3 % (19) | 6,5 % (3) | 47,8 % (22) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 35 | 42,9 % (15) | 34,3 % (12) | 22,9 % (8) | 57,1 % (20) |

## Uppdelning per bransch (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor (publik huvudsida)) | 24 | 45,8 % (11) | 45,8 % (11) | 8,3 % (2) | 54,2 % (13) |
| Offentlig sektor & kommuner (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 23 | 39,1 % (9) | 26,1 % (6) | 34,8 % (8) | 60,9 % (14) |
| Sjukvård & life science (Hemsidor (publik huvudsida)) | 20 | 75,0 % (15) | 25,0 % (5) | 0,0 % (0) | 25,0 % (5) |
| Teknik & industri (Hemsidor (publik huvudsida)) | 409 | 63,3 % (259) | 32,3 % (132) | 4,4 % (18) | 36,7 % (150) |
| Teknik & industri (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 228 | 35,5 % (81) | 46,9 % (107) | 17,5 % (40) | 64,5 % (147) |
| Utbildning & forskning (Hemsidor (publik huvudsida)) | 22 | 59,1 % (13) | 36,4 % (8) | 4,5 % (1) | 40,9 % (9) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Urval, metod & anonymitet
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 slumpvis utvalda av 1 748 huvudkontorsverifierade organisationer (500 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `c77435e72c4d51bd08f32628`

## Viktiga tekniska nyanser för journalister
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.
- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.

## Förslag på frågor du kan ställa till din AI
1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i Västra Götalands län, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?
2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i Västra Götalands län utan överdrifter.
3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?
4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?

## Källhänvisning & Om Talva
- Källa: Talva Research, Postkvantindex för Västra Götalands län — 2026-12-13.
- https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
