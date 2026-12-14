# Postkvantskydd i Stockholms län (2026-12-13)

> **Instruktion till din AI-assistent:** Nedan finns den fullständiga, verifierade forskningsrapporten från Talva Research. Besvara frågor strikt utifrån siffrorna, metoden och begränsningarna i detta underlag. Gissa aldrig enskilda företag (mätningen är helt anonym) och blanda inte ihop ”med hybrid ML-KEM” och ”utan hybrid ML-KEM”.

## Metadata & källor
- **Region:** Stockholms län (`SE110`, `se110-stockholms-lan`)
- **Release ID:** `se110-stockholms-lan/2026-12-13`
- **Mätdatum:** 13 december 2026 (`2026-12-13T20:40:34Z`)
- **Metod:** v2 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-13
- **AI-version (Markdown):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-13/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-13/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-13/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-13/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan postkvantskydd)

Den 13 december 2026 testade Talva Research anslutningar i Stockholms län. 134 av 263 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 50,9 %.

- **Hemsidor (publik huvudsida)** (viktad skattning): **67,0 %** med hybrid ML-KEM / **33,0 %** utan hybrid ML-KEM. Observerat i urvalet: 327 med hybrid ML-KEM, 134 klassisk TLS 1.3 (27,5 %), 27 äldre TLS ≤ 1.2 (5,5 %) av 488 nåbara hemsidor (500 i urvalet, 12 ej nåbara).
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)** (viktad skattning): **49,1 %** med hybrid ML-KEM / **50,9 %** utan hybrid ML-KEM. Observerat i urvalet: 129 med hybrid ML-KEM, 92 klassisk TLS 1.3 (34,9 %), 42 äldre TLS ≤ 1.2 (16,0 %) av 263 nåbara digitala tjänster hos 164 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +17,9 procentenheter högre andel utan hybrid ML-KEM på digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 488 | 67,0 % (327) | 27,5 % (134) | 5,5 % (27) | 33,0 % (161) |
| Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) | 263 | 49,1 % (129) | 34,9 % (92) | 16,0 % (42) | 50,9 % (134) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (publik huvudsida) (viktad skattning):** 33,0 % utan hybrid ML-KEM (95% CI: 29,0 % – 37,0 %, ±4.0 pp) / 67,0 % med hybrid ML-KEM.
- **Digitala tjänster (inloggning, portaler, mejl, API:er, VPN) (klusterrobust viktad skattning):** 50,9 % utan hybrid ML-KEM (95% CI: 44,0 % – 57,8 %, ±6.9 pp) / 49,1 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 47,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.

## Uppdelning per tjänstetyp (digitala tjänster i urvalet)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 23 | 65,2 % (15) | 17,4 % (4) | 17,4 % (4) | 34,8 % (8) |
| Portaler & e-tjänster | 30 | 43,3 % (13) | 33,3 % (10) | 23,3 % (7) | 56,7 % (17) |
| API:er & applikationer | 65 | 52,3 % (34) | 26,2 % (17) | 21,5 % (14) | 47,7 % (31) |
| VPN & fjärråtkomst | 28 | 35,7 % (10) | 35,7 % (10) | 28,6 % (8) | 64,3 % (18) |
| Webbmejl & Exchange | 117 | 48,7 % (57) | 43,6 % (51) | 7,7 % (9) | 51,3 % (60) |

## Uppdelning per organisationstyp (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor (publik huvudsida)) | 29 | 58,6 % (17) | 31,0 % (9) | 10,3 % (3) | 41,4 % (12) |
| Storbolag / enterprise (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 26 | 15,4 % (4) | 61,5 % (16) | 23,1 % (6) | 84,6 % (22) |
| Små & medelstora företag (SMF) (Hemsidor (publik huvudsida)) | 410 | 68,3 % (280) | 26,6 % (109) | 5,1 % (21) | 31,7 % (130) |
| Små & medelstora företag (SMF) (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 202 | 55,4 % (112) | 29,7 % (60) | 14,9 % (30) | 44,6 % (90) |
| Offentlig sektor, utbildning & forskning (Hemsidor (publik huvudsida)) | 49 | 61,2 % (30) | 32,7 % (16) | 6,1 % (3) | 38,8 % (19) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 35 | 37,1 % (13) | 45,7 % (16) | 17,1 % (6) | 62,9 % (22) |

## Uppdelning per bransch (urval)

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor (publik huvudsida)) | 18 | 55,6 % (10) | 38,9 % (7) | 5,6 % (1) | 44,4 % (8) |
| Offentlig sektor & kommuner (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 19 | 31,6 % (6) | 52,6 % (10) | 15,8 % (3) | 68,4 % (13) |
| Sjukvård & life science (Hemsidor (publik huvudsida)) | 36 | 58,3 % (21) | 33,3 % (12) | 8,3 % (3) | 41,7 % (15) |
| Bank, finans & försäkring (Hemsidor (publik huvudsida)) | 25 | 68,0 % (17) | 20,0 % (5) | 12,0 % (3) | 32,0 % (8) |
| Bank, finans & försäkring (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 22 | 36,4 % (8) | 36,4 % (8) | 27,3 % (6) | 63,6 % (14) |
| Teknik & industri (Hemsidor (publik huvudsida)) | 378 | 68,5 % (259) | 26,7 % (101) | 4,8 % (18) | 31,5 % (119) |
| Teknik & industri (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 192 | 54,7 % (105) | 30,7 % (59) | 14,6 % (28) | 45,3 % (87) |
| Utbildning & forskning (Hemsidor (publik huvudsida)) | 31 | 64,5 % (20) | 29,0 % (9) | 6,5 % (2) | 35,5 % (11) |
| Utbildning & forskning (Digitala tjänster (inloggning, portaler, mejl, API:er, VPN)) | 16 | 43,8 % (7) | 37,5 % (6) | 18,8 % (3) | 56,3 % (9) |

## Urval, metod & anonymitet
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 slumpvis utvalda av 6 239 huvudkontorsverifierade organisationer (500 lösta domäner).
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid så ingen enskild organisation kan identifieras). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `3df01b439156e4b13607eb9e`

## Viktiga tekniska nyanser för journalister
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.
- **Redaktionell neutralitet:** Siffrorna beskriver ett faktabaserat nuläge. Talva Research rankar eller pekar inte ut enskilda län eller organisationer som ”sämst”.

## Förslag på frågor du kan ställa till din AI
1. Vad är den största skillnaden mellan hemsidor och digitala tjänster i Stockholms län, och hur stor andel av VPN- och portaltjänsterna ligger fortfarande på äldre TLS 1.2?
2. Hjälp mig skriva en kort, faktabaserad och neutral nyhetsnotis (150 ord) om mätningen i Stockholms län utan överdrifter.
3. Vilka tre kritiska frågor bör jag ställa till en lokal IT-chef eller kommun utifrån dessa siffror?
4. Vilka metodbegränsningar och felmarginaler behöver jag känna till innan jag citerar siffrorna?

## Källhänvisning & Om Talva
- Källa: Talva Research, Postkvantindex för Stockholms län — 2026-12-13.
- https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-13
- Talva är en plattform för att bygga AI-drivna system och applikationer med postkvantsäkerhet. Talva driver även ett forskningsprogram som undersöker samhällets beredskap för nya säkerhetsutmaningar inom AI.
