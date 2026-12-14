# Postkvantskydd i Västmanlands län (2026-12-13)

> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.

## Metadata & källor
- **Region:** Västmanlands län (`SE125`, `se125-vastmanlands-lan`)
- **Release ID:** `se125-vastmanlands-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:15:57Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se125-vastmanlands-lan/2026-12-13
- **AI-version (Markdown):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se125-vastmanlands-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan postkvantskydd)

Den 13 december 2026 testade Talva Research anslutningar i Västmanlands län. 54 av 78 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 69,2 %.

- **Hemsidor (publik huvudsida)** (viktad skattning): **60,5 %** med hybrid ML-KEM / **39,5 %** utan hybrid ML-KEM. Observerat i urvalet: 106 med hybrid ML-KEM, 55 klassisk TLS 1.3 (31,5 %), 14 äldre TLS ≤ 1.2 (8,0 %) av 175 nåbara hemsidor (180 i urvalet, 5 ej nåbara).
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)** (viktad skattning): **30,8 %** med hybrid ML-KEM / **69,2 %** utan hybrid ML-KEM. Observerat i urvalet: 24 med hybrid ML-KEM, 33 klassisk TLS 1.3 (42,3 %), 21 äldre TLS ≤ 1.2 (26,9 %) av 78 nåbara digitala tjänster hos 51 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +29,7 procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 175 | 60,5 % (106) | 31,5 % (55) | 8,0 % (14) | 39,5 % (69) |
| Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) | 78 | 30,8 % (24) | 42,3 % (33) | 26,9 % (21) | 69,2 % (54) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (publik huvudsida) (viktad skattning):** 39,5 % utan hybrid ML-KEM (95% CI: 35,5 % – 43,5 %, ±4.0 pp) / 60,5 % med hybrid ML-KEM.
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) (klusterrobust viktad skattning):** 69,2 % utan hybrid ML-KEM (95% CI: 62,5 % – 75,9 %, ±6.7 pp) / 30,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 66,6 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (digitala tjänster i urvalet)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 16 | 31,3 % (5) | 25,0 % (4) | 43,8 % (7) | 68,8 % (11) |
| Webbmejl & Exchange | 25 | 24,0 % (6) | 60,0 % (15) | 16,0 % (4) | 76,0 % (19) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Uppdelning per organisationstyp (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor (publik huvudsida)) | 158 | 60,1 % (95) | 31,6 % (50) | 8,2 % (13) | 39,9 % (63) |
| Små & medelstora företag (SMF) (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 68 | 33,8 % (23) | 42,6 % (29) | 23,5 % (16) | 66,2 % (45) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Uppdelning per bransch (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik & industri (Hemsidor (publik huvudsida)) | 144 | 61,8 % (89) | 29,2 % (42) | 9,0 % (13) | 38,2 % (55) |
| Teknik & industri (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 61 | 36,1 % (22) | 42,6 % (26) | 21,3 % (13) | 63,9 % (39) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl.*

## Urval, metod & anonymitet
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 180 slumpvis utvalda av 258 huvudkontorsverifierade organisationer (180 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än 15 nåbara enheter maskeras (9 maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `c9afde6d1494f7de4617526f`

## Viktiga tekniska nyanser för journalister
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.
- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.

## Förslag på frågor du kan ställa till din AI
1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i Västmanlands län, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?
2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i Västmanlands län utan överdrifter.
3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?
4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?

## Källhänvisning & Om Talva
- Källa: Talva Research, Postkvantindex för Västmanlands län — 2026-12-13.
- https://talva.dev/pqc-index/se125-vastmanlands-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
