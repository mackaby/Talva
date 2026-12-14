# Postkvantskydd i Södermanlands län (2026-12-13)

> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.

## Metadata & källor
- **Region:** Södermanlands län (`SE122`, `se122-sodermanlands-lan`)
- **Release ID:** `se122-sodermanlands-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:15:49Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se122-sodermanlands-lan/2026-12-13
- **AI-version (Markdown):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan postkvantskydd)

Den 13 december 2026 testade Talva Research anslutningar i Södermanlands län. 41 av 58 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 70,8 %.

- **Hemsidor (publik huvudsida)** (viktad skattning): **55,6 %** med hybrid ML-KEM / **44,4 %** utan hybrid ML-KEM. Observerat i urvalet: 60 med hybrid ML-KEM, 34 klassisk TLS 1.3 (31,5 %), 14 äldre TLS ≤ 1.2 (12,9 %) av 108 nåbara hemsidor (109 i urvalet, 1 ej nåbara).
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)** (viktad skattning): **29,2 %** med hybrid ML-KEM / **70,8 %** utan hybrid ML-KEM. Observerat i urvalet: 17 med hybrid ML-KEM, 36 klassisk TLS 1.3 (62,1 %), 5 äldre TLS ≤ 1.2 (8,7 %) av 58 nåbara digitala tjänster hos 37 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +26,4 procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 108 | 55,6 % (60) | 31,5 % (34) | 12,9 % (14) | 44,4 % (48) |
| Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) | 58 | 29,2 % (17) | 62,1 % (36) | 8,7 % (5) | 70,8 % (41) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (publik huvudsida) (viktad skattning):** 44,4 % utan hybrid ML-KEM (95% CI: 39,2 % – 49,6 %, ±5.2 pp) / 55,6 % med hybrid ML-KEM.
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) (klusterrobust viktad skattning):** 70,8 % utan hybrid ML-KEM (95% CI: 62,7 % – 78,9 %, ±8.1 pp) / 29,2 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 70,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (digitala tjänster i urvalet)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Webbmejl & Exchange | 28 | 32,1 % (9) | 60,7 % (17) | 7,1 % (2) | 67,9 % (19) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Uppdelning per organisationstyp (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor (publik huvudsida)) | 92 | 55,4 % (51) | 30,4 % (28) | 14,1 % (13) | 44,6 % (41) |
| Små & medelstora företag (SMF) (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 42 | 38,1 % (16) | 59,5 % (25) | 2,4 % (1) | 61,9 % (26) |
| Offentlig sektor, utbildning & forskning (Hemsidor (publik huvudsida)) | 15 | 60,0 % (9) | 40,0 % (6) | 0,0 % (0) | 40,0 % (6) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Uppdelning per bransch (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik & industri (Hemsidor (publik huvudsida)) | 84 | 53,6 % (45) | 31,0 % (26) | 15,5 % (13) | 46,4 % (39) |
| Teknik & industri (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 39 | 30,8 % (12) | 69,2 % (27) | 0,0 % (0) | 69,2 % (27) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Urval, metod & anonymitet
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 109 slumpvis utvalda av 157 huvudkontorsverifierade organisationer (109 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än 15 nåbara enheter maskeras (9 maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `7b07ebc91e8dae545bceccad`

## Viktiga tekniska nyanser för journalister
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.
- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.

## Förslag på frågor du kan ställa till din AI
1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i Södermanlands län, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?
2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i Södermanlands län utan överdrifter.
3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?
4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?

## Källhänvisning & Om Talva
- Källa: Talva Research, Postkvantindex för Södermanlands län — 2026-12-13.
- https://talva.dev/pqc-index/se122-sodermanlands-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
