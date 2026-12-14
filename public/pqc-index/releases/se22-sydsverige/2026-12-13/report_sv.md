# Postkvantskydd i Sydsverige (2026-12-13)

> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.

## Metadata & källor
- **Region:** Sydsverige (`SE22`, `se22-sydsverige`)
- **Release ID:** `se22-sydsverige/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:45:17Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se22-sydsverige/2026-12-13
- **AI-version (Markdown):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan postkvantskydd)

Den 13 december 2026 testade Talva Research anslutningar i Sydsverige. 172 av 273 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 62,5 %.

- **Hemsidor (publik huvudsida)** (viktad skattning): **57,7 %** med hybrid ML-KEM / **42,3 %** utan hybrid ML-KEM. Observerat i urvalet: 301 med hybrid ML-KEM, 196 klassisk TLS 1.3 (36,8 %), 29 äldre TLS ≤ 1.2 (5,5 %) av 526 nåbara hemsidor (551 i urvalet, 25 ej nåbara).
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)** (viktad skattning): **37,5 %** med hybrid ML-KEM / **62,5 %** utan hybrid ML-KEM. Observerat i urvalet: 101 med hybrid ML-KEM, 115 klassisk TLS 1.3 (40,8 %), 57 äldre TLS ≤ 1.2 (21,8 %) av 273 nåbara digitala tjänster hos 175 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +20,2 procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 526 | 57,7 % (301) | 36,8 % (196) | 5,5 % (29) | 42,3 % (225) |
| Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) | 273 | 37,5 % (101) | 40,8 % (115) | 21,8 % (57) | 62,5 % (172) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (publik huvudsida) (viktad skattning):** 42,3 % utan hybrid ML-KEM (95% CI: 38,6 % – 46,0 %, ±3.7 pp) / 57,7 % med hybrid ML-KEM.
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) (klusterrobust viktad skattning):** 62,5 % utan hybrid ML-KEM (95% CI: 55,9 % – 69,1 %, ±6.6 pp) / 37,5 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 62,0 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (digitala tjänster i urvalet)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 22 | 40,9 % (9) | 36,4 % (8) | 22,7 % (5) | 59,1 % (13) |
| Portaler & e-tjänster | 44 | 31,8 % (14) | 36,4 % (16) | 31,8 % (14) | 68,2 % (30) |
| API:er & applikationer | 40 | 57,5 % (23) | 30,0 % (12) | 12,5 % (5) | 42,5 % (17) |
| VPN & fjärråtkomst | 47 | 21,3 % (10) | 46,8 % (22) | 31,9 % (15) | 78,7 % (37) |
| Webbmejl & Exchange | 120 | 37,5 % (45) | 47,5 % (57) | 15,0 % (18) | 62,5 % (75) |

## Uppdelning per organisationstyp (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor (publik huvudsida)) | 24 | 75,0 % (18) | 16,7 % (4) | 8,3 % (2) | 25,0 % (6) |
| Storbolag / enterprise (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 17 | 64,7 % (11) | 29,4 % (5) | 5,9 % (1) | 35,3 % (6) |
| Små & medelstora företag (SMF) (Hemsidor (publik huvudsida)) | 457 | 56,9 % (260) | 38,3 % (175) | 4,8 % (22) | 43,1 % (197) |
| Små & medelstora företag (SMF) (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 232 | 35,8 % (83) | 42,7 % (99) | 21,6 % (50) | 64,2 % (149) |
| Offentlig sektor, utbildning & forskning (Hemsidor (publik huvudsida)) | 45 | 51,1 % (23) | 37,8 % (17) | 11,1 % (5) | 48,9 % (22) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 24 | 29,2 % (7) | 45,8 % (11) | 25,0 % (6) | 70,8 % (17) |

## Uppdelning per bransch (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor (publik huvudsida)) | 24 | 54,2 % (13) | 29,2 % (7) | 16,7 % (4) | 45,8 % (11) |
| Offentlig sektor & kommuner (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 21 | 23,8 % (5) | 47,6 % (10) | 28,6 % (6) | 76,2 % (16) |
| Sjukvård & life science (Hemsidor (publik huvudsida)) | 42 | 52,4 % (22) | 45,2 % (19) | 2,4 % (1) | 47,6 % (20) |
| Sjukvård & life science (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 26 | 26,9 % (7) | 65,4 % (17) | 7,7 % (2) | 73,1 % (19) |
| Bank, finans & försäkring (Hemsidor (publik huvudsida)) | 16 | 43,8 % (7) | 43,8 % (7) | 12,5 % (2) | 56,3 % (9) |
| Teknik & industri (Hemsidor (publik huvudsida)) | 423 | 58,9 % (249) | 36,2 % (153) | 5,0 % (21) | 41,1 % (174) |
| Teknik & industri (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 216 | 38,0 % (82) | 39,8 % (86) | 22,2 % (48) | 62,0 % (134) |
| Utbildning & forskning (Hemsidor (publik huvudsida)) | 21 | 47,6 % (10) | 47,6 % (10) | 4,8 % (1) | 52,4 % (11) |

## Urval, metod & anonymitet
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 551 slumpvis utvalda av 1 968 huvudkontorsverifierade organisationer (551 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `1b856a02cddb9886b04804b4`

## Viktiga tekniska nyanser för journalister
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.
- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.

## Förslag på frågor du kan ställa till din AI
1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i Sydsverige, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?
2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i Sydsverige utan överdrifter.
3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?
4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?

## Källhänvisning & Om Talva
- Källa: Talva Research, Postkvantindex för Sydsverige — 2026-12-13.
- https://talva.dev/pqc-index/se22-sydsverige/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
