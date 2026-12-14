# Postkvantskydd i Dalarnas län (2026-12-13)

> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.

## Metadata & källor
- **Region:** Dalarnas län (`SE312`, `se312-dalarnas-lan`)
- **Release ID:** `se312-dalarnas-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:15:55Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-13
- **AI-version (Markdown):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan postkvantskydd)

Den 13 december 2026 testade Talva Research anslutningar i Dalarnas län. 64 av 103 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 62,1 %.

- **Hemsidor (publik huvudsida)** (viktad skattning): **63,9 %** med hybrid ML-KEM / **36,1 %** utan hybrid ML-KEM. Observerat i urvalet: 92 med hybrid ML-KEM, 42 klassisk TLS 1.3 (29,2 %), 10 äldre TLS ≤ 1.2 (6,9 %) av 144 nåbara hemsidor (145 i urvalet, 1 ej nåbara).
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)** (viktad skattning): **37,9 %** med hybrid ML-KEM / **62,1 %** utan hybrid ML-KEM. Observerat i urvalet: 39 med hybrid ML-KEM, 41 klassisk TLS 1.3 (39,8 %), 23 äldre TLS ≤ 1.2 (22,3 %) av 103 nåbara digitala tjänster hos 60 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +26,0 procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 144 | 63,9 % (92) | 29,2 % (42) | 6,9 % (10) | 36,1 % (52) |
| Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) | 103 | 37,9 % (39) | 39,8 % (41) | 22,3 % (23) | 62,1 % (64) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (publik huvudsida) (viktad skattning):** 36,1 % utan hybrid ML-KEM (95% CI: 31,8 % – 40,4 %, ±4.3 pp) / 63,9 % med hybrid ML-KEM.
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) (klusterrobust viktad skattning):** 62,1 % utan hybrid ML-KEM (95% CI: 55,7 % – 68,5 %, ±6.4 pp) / 37,9 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 58,3 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (digitala tjänster i urvalet)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 24 | 41,7 % (10) | 25,0 % (6) | 33,3 % (8) | 58,3 % (14) |
| VPN & fjärråtkomst | 23 | 8,7 % (2) | 65,2 % (15) | 26,1 % (6) | 91,3 % (21) |
| Webbmejl & Exchange | 39 | 53,8 % (21) | 33,3 % (13) | 12,8 % (5) | 46,2 % (18) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Uppdelning per organisationstyp (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor (publik huvudsida)) | 119 | 62,2 % (74) | 30,3 % (36) | 7,6 % (9) | 37,8 % (45) |
| Små & medelstora företag (SMF) (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 69 | 42,0 % (29) | 42,0 % (29) | 15,9 % (11) | 58,0 % (40) |
| Offentlig sektor, utbildning & forskning (Hemsidor (publik huvudsida)) | 21 | 71,4 % (15) | 23,8 % (5) | 4,8 % (1) | 28,6 % (6) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 30 | 26,7 % (8) | 33,3 % (10) | 40,0 % (12) | 73,3 % (22) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Uppdelning per bransch (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik & industri (Hemsidor (publik huvudsida)) | 112 | 62,5 % (70) | 31,3 % (35) | 6,3 % (7) | 37,5 % (42) |
| Teknik & industri (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 73 | 42,5 % (31) | 42,5 % (31) | 15,1 % (11) | 57,5 % (42) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Urval, metod & anonymitet
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 145 slumpvis utvalda av 208 huvudkontorsverifierade organisationer (145 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än 15 nåbara enheter maskeras (7 maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `e4b0762016ed78b8c7c92290`

## Viktiga tekniska nyanser för journalister
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.
- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.

## Förslag på frågor du kan ställa till din AI
1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i Dalarnas län, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?
2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i Dalarnas län utan överdrifter.
3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?
4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?

## Källhänvisning & Om Talva
- Källa: Talva Research, Postkvantindex för Dalarnas län — 2026-12-13.
- https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
