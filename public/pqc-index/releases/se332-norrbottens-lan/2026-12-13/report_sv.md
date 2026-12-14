# Postkvantskydd i Norrbottens län (2026-12-13)

> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.

## Metadata & källor
- **Region:** Norrbottens län (`SE332`, `se332-norrbottens-lan`)
- **Release ID:** `se332-norrbottens-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:22Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-13
- **AI-version (Markdown):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan postkvantskydd)

Den 13 december 2026 testade Talva Research anslutningar i Norrbottens län. 59 av 83 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 71,2 %.

- **Hemsidor (publik huvudsida)** (viktad skattning): **62,5 %** med hybrid ML-KEM / **37,5 %** utan hybrid ML-KEM. Observerat i urvalet: 85 med hybrid ML-KEM, 47 klassisk TLS 1.3 (34,6 %), 4 äldre TLS ≤ 1.2 (3,0 %) av 136 nåbara hemsidor (142 i urvalet, 6 ej nåbara).
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)** (viktad skattning): **28,8 %** med hybrid ML-KEM / **71,2 %** utan hybrid ML-KEM. Observerat i urvalet: 24 med hybrid ML-KEM, 42 klassisk TLS 1.3 (50,6 %), 17 äldre TLS ≤ 1.2 (20,6 %) av 83 nåbara digitala tjänster hos 54 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +33,7 procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 136 | 62,5 % (85) | 34,6 % (47) | 3,0 % (4) | 37,5 % (51) |
| Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) | 83 | 28,8 % (24) | 50,6 % (42) | 20,6 % (17) | 71,2 % (59) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (publik huvudsida) (viktad skattning):** 37,5 % utan hybrid ML-KEM (95% CI: 32,9 % – 42,1 %, ±4.6 pp) / 62,5 % med hybrid ML-KEM.
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) (klusterrobust viktad skattning):** 71,2 % utan hybrid ML-KEM (95% CI: 64,4 % – 78,0 %, ±6.8 pp) / 28,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 66,7 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (digitala tjänster i urvalet)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 17 | 41,2 % (7) | 29,4 % (5) | 29,4 % (5) | 58,8 % (10) |
| Webbmejl & Exchange | 37 | 16,2 % (6) | 70,3 % (26) | 13,5 % (5) | 83,8 % (31) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Uppdelning per organisationstyp (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor (publik huvudsida)) | 119 | 63,0 % (75) | 34,5 % (41) | 2,5 % (3) | 37,0 % (44) |
| Små & medelstora företag (SMF) (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 64 | 32,8 % (21) | 50,0 % (32) | 17,2 % (11) | 67,2 % (43) |
| Offentlig sektor, utbildning & forskning (Hemsidor (publik huvudsida)) | 15 | 60,0 % (9) | 33,3 % (5) | 6,7 % (1) | 40,0 % (6) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 15 | 13,3 % (2) | 53,3 % (8) | 33,3 % (5) | 86,7 % (13) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Uppdelning per bransch (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik & industri (Hemsidor (publik huvudsida)) | 112 | 62,5 % (70) | 34,8 % (39) | 2,7 % (3) | 37,5 % (42) |
| Teknik & industri (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 62 | 33,9 % (21) | 54,8 % (34) | 11,3 % (7) | 66,1 % (41) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Urval, metod & anonymitet
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 142 slumpvis utvalda av 205 huvudkontorsverifierade organisationer (142 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än 15 nåbara enheter maskeras (8 maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `e233aee5f6ddbdefcedf6467`

## Viktiga tekniska nyanser för journalister
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.
- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.

## Förslag på frågor du kan ställa till din AI
1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i Norrbottens län, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?
2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i Norrbottens län utan överdrifter.
3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?
4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?

## Källhänvisning & Om Talva
- Källa: Talva Research, Postkvantindex för Norrbottens län — 2026-12-13.
- https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
