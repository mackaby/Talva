# Postkvantskydd i Västsverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Västsverige (`SE23`, `se23-vastsverige`)
- **Release ID:** `se23-vastsverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:46Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se23-vastsverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se23-vastsverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Västsverige. 281 av 478 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 58,2 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 268 av 919 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **54,2 %** med hybrid ML-KEM / **45,8 %** utan hybrid ML-KEM. Observerat i urvalet: 521 med hybrid ML-KEM, 335 klassisk TLS 1.3 (39,7 %), 63 äldre TLS ≤ 1.2 (6,1 %) av 919 nåbara hemsidor (1 000 i urvalet, 81 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **41,8 %** med hybrid ML-KEM / **58,2 %** utan hybrid ML-KEM. Observerat i urvalet: 197 med hybrid ML-KEM, 200 klassisk TLS 1.3 (44,3 %), 81 äldre TLS ≤ 1.2 (13,9 %) av 478 nåbara domänbundna digitala tjänster hos 268 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +12,4 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 919 | 54,2 % (521) | 39,7 % (335) | 6,1 % (63) | 45,8 % (398) |
| Digitala tjänster (domänbundna subdomäner) | 478 | 41,8 % (197) | 44,3 % (200) | 13,9 % (81) | 58,2 % (281) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,8 % utan hybrid ML-KEM (95% CI: 41,2 % – 50,4 %, ±4.6 pp) / 54,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 58,2 % utan hybrid ML-KEM (95% CI: 51,3 % – 65,1 %, ±6.9 pp) / 41,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 51,7 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 46 | 28,3 % (13) | 41,3 % (19) | 30,4 % (14) | 71,7 % (33) |
| Portaler & e-tjänster | 142 | 42,3 % (60) | 42,3 % (60) | 15,5 % (22) | 57,7 % (82) |
| API:er & applikationer | 83 | 57,8 % (48) | 30,1 % (25) | 12,0 % (10) | 42,2 % (35) |
| VPN & fjärråtkomst | 89 | 14,6 % (13) | 53,9 % (48) | 31,5 % (28) | 85,4 % (76) |
| Webbmejl & Exchange | 118 | 53,4 % (63) | 40,7 % (48) | 5,9 % (7) | 46,6 % (55) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 19 | 68,4 % (13) | 21,1 % (4) | 10,5 % (2) | 31,6 % (6) |
| Storbolag / enterprise (Digitala tjänster) | 31 | 38,7 % (12) | 54,8 % (17) | 6,5 % (2) | 61,3 % (19) |
| Små & medelstora företag (SMF) (Hemsidor) | 779 | 56,6 % (441) | 36,5 % (284) | 6,9 % (54) | 43,4 % (338) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 351 | 47,0 % (165) | 39,3 % (138) | 13,7 % (48) | 53,0 % (186) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 121 | 55,4 % (67) | 38,8 % (47) | 5,8 % (7) | 44,6 % (54) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 96 | 20,8 % (20) | 46,9 % (45) | 32,3 % (31) | 79,2 % (76) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 93 | 58,1 % (54) | 37,6 % (35) | 4,3 % (4) | 41,9 % (39) |
| Offentlig sektor & kommuner (Digitala tjänster) | 82 | 20,7 % (17) | 43,9 % (36) | 35,4 % (29) | 79,3 % (65) |
| Sjukvård & life science (Hemsidor) | 65 | 47,7 % (31) | 44,6 % (29) | 7,7 % (5) | 52,3 % (34) |
| Sjukvård & life science (Digitala tjänster) | 28 | 35,7 % (10) | 57,1 % (16) | 7,1 % (2) | 64,3 % (18) |
| Bank, finans & försäkring (Hemsidor) | 29 | 79,3 % (23) | 17,2 % (5) | 3,4 % (1) | 20,7 % (6) |
| Bank, finans & försäkring (Digitala tjänster) | 15 | 46,7 % (7) | 33,3 % (5) | 20,0 % (3) | 53,3 % (8) |
| Teknik, industri & övriga branscher (Hemsidor) | 711 | 56,7 % (403) | 36,1 % (257) | 7,2 % (51) | 43,3 % (308) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 339 | 47,2 % (160) | 39,5 % (134) | 13,3 % (45) | 52,8 % (179) |
| Utbildning & forskning (Hemsidor) | 21 | 47,6 % (10) | 42,9 % (9) | 9,5 % (2) | 52,4 % (11) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 000 utvalda via disproportionerligt stratifierat slumpurval ur 8 339 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (1 000 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (1 maskerad delgrupp/tjänsterad i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `47265e2955b8323783270c25`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (430 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (48 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 153 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 1 000):** Microsoft 365: 52,2 % (522) · Nordic/Managed Webhost: 16,0 % (160) · No MX: 11,1 % (111) · Other Third-Party MX: 9,0 % (90) · Google Workspace: 8,0 % (80) · Self-Hosted Domain MX: 2,6 % (26) · Cloud Email Security Gateway: 1,1 % (11).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (268 av 919 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (29,7 %, 142 av 478). Jämförelse: *Webbmejl & Exchange* har 53,4 % med hybrid ML-KEM (5,9 % äldre TLS ≤ 1.2), medan övriga 360 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 37,2 % med hybrid ML-KEM (20,6 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Västsverige — 2026-12-14.](https://talva.dev/pqc-index/se23-vastsverige/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
