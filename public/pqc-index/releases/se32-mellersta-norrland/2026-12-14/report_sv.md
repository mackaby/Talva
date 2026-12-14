# Postkvantskydd i Mellersta Norrland (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Mellersta Norrland (`SE32`, `se32-mellersta-norrland`)
- **Release ID:** `se32-mellersta-norrland/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:51Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se32-mellersta-norrland/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Mellersta Norrland. 212 av 321 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 65,5 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 176 av 781 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **57,3 %** med hybrid ML-KEM / **42,7 %** utan hybrid ML-KEM. Observerat i urvalet: 446 med hybrid ML-KEM, 294 klassisk TLS 1.3 (37,5 %), 41 äldre TLS ≤ 1.2 (5,2 %) av 781 nåbara hemsidor (856 i urvalet, 75 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **34,5 %** med hybrid ML-KEM / **65,5 %** utan hybrid ML-KEM. Observerat i urvalet: 109 med hybrid ML-KEM, 153 klassisk TLS 1.3 (47,9 %), 59 äldre TLS ≤ 1.2 (17,7 %) av 321 nåbara domänbundna digitala tjänster hos 176 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +22,8 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 781 | 57,3 % (446) | 37,5 % (294) | 5,2 % (41) | 42,7 % (335) |
| Digitala tjänster (domänbundna subdomäner) | 321 | 34,5 % (109) | 47,9 % (153) | 17,7 % (59) | 65,5 % (212) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 42,7 % utan hybrid ML-KEM (95% CI: 40,5 % – 44,9 %, ±2.2 pp) / 57,3 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 65,5 % utan hybrid ML-KEM (95% CI: 61,0 % – 70,0 %, ±4.5 pp) / 34,5 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 61,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 27 | 22,2 % (6) | 55,6 % (15) | 22,2 % (6) | 77,8 % (21) |
| Portaler & e-tjänster | 83 | 37,3 % (31) | 42,2 % (35) | 20,5 % (17) | 62,7 % (52) |
| API:er & applikationer | 43 | 37,2 % (16) | 39,5 % (17) | 23,3 % (10) | 62,8 % (27) |
| VPN & fjärråtkomst | 45 | 26,7 % (12) | 55,6 % (25) | 17,8 % (8) | 73,3 % (33) |
| Webbmejl & Exchange | 123 | 35,8 % (44) | 49,6 % (61) | 14,6 % (18) | 64,2 % (79) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 701 | 56,9 % (399) | 37,8 % (265) | 5,3 % (37) | 43,1 % (302) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 243 | 35,4 % (86) | 50,2 % (122) | 14,4 % (35) | 64,6 % (157) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 79 | 58,2 % (46) | 36,7 % (29) | 5,1 % (4) | 41,8 % (33) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 72 | 29,2 % (21) | 40,3 % (29) | 30,6 % (22) | 70,8 % (51) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 58 | 56,9 % (33) | 36,2 % (21) | 6,9 % (4) | 43,1 % (25) |
| Offentlig sektor & kommuner (Digitala tjänster) | 62 | 24,2 % (15) | 41,9 % (26) | 33,9 % (21) | 75,8 % (47) |
| Sjukvård & life science (Hemsidor) | 74 | 62,2 % (46) | 33,8 % (25) | 4,1 % (3) | 37,8 % (28) |
| Sjukvård & life science (Digitala tjänster) | 25 | 48,0 % (12) | 24,0 % (6) | 28,0 % (7) | 52,0 % (13) |
| Bank, finans & försäkring (Hemsidor) | 22 | 45,5 % (10) | 50,0 % (11) | 4,5 % (1) | 54,5 % (12) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 612 | 57,0 % (349) | 37,6 % (230) | 5,4 % (33) | 43,0 % (263) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 214 | 35,0 % (75) | 52,3 % (112) | 12,6 % (27) | 65,0 % (139) |
| Utbildning & forskning (Hemsidor) | 15 | 53,3 % (8) | 46,7 % (7) | 0,0 % (0) | 46,7 % (7) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 856 utvalda via disproportionerligt stratifierat slumpurval ur 1 404 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (856 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `599b11bba39404c79eaa2bb2`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (295 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (26 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 90 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 856):** Microsoft 365: 36,6 % (313) · Nordic/Managed Webhost: 22,3 % (191) · Other Third-Party MX: 15,4 % (132) · No MX: 13,0 % (111) · Google Workspace: 6,5 % (56) · Self-Hosted Domain MX: 5,8 % (50) · Cloud Email Security Gateway: 0,4 % (3).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (176 av 781 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (38,3 %, 123 av 321). Jämförelse: *Webbmejl & Exchange* har 35,8 % med hybrid ML-KEM (14,6 % äldre TLS ≤ 1.2), medan övriga 198 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 32,8 % med hybrid ML-KEM (20,7 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Mellersta Norrland — 2026-12-14.](https://talva.dev/pqc-index/se32-mellersta-norrland/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
