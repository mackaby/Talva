# Postkvantskydd i Södermanlands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

**Rättelse (2026-12-14)** · Vi har rättat AI-underlaget. Tjänsterna räknas bland alla utvalda organisationer. Andelen på organisationsnivå avser organisationer där ingen av de testade tjänsterna använde hybrid ML-KEM. Mätvärdena är oförändrade.

## Metadata & källor
- **Region:** Södermanlands län (`SE122`, `se122-sodermanlands-lan`)
- **Release ID:** `se122-sodermanlands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:40Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se122-sodermanlands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se122-sodermanlands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Södermanlands län. 94 av 151 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Det motsvarar 62,3 % i urvalet. Den viktade uppskattningen för regionen är 61,7 % (95 % KI 55,3 %–68,1 %).

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 91 av 500 organisationer i urvalet — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **53,7 %** med hybrid ML-KEM / **46,3 %** utan hybrid ML-KEM.
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **38,3 %** med hybrid ML-KEM / **61,7 %** utan hybrid ML-KEM.
- **Skillnad i andel utan hybrid ML-KEM** (digitala tjänster minus hemsidor): +15,4 procentenheter. Skillnaden kan bero på urvalet.

### Observerade antal och andelar i urvalet (oviktade)

Hemsidor som inte gick att nå (52) ingår inte i andelarna.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 448 | 53,6 % (240) | 37,7 % (169) | 8,7 % (39) | 46,4 % (208) |
| Digitala tjänster (domänbundna subdomäner) | 151 | 37,7 % (57) | 46,4 % (70) | 15,9 % (24) | 62,3 % (94) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 46,3 % utan hybrid ML-KEM (95% CI: 43,1 % – 49,5 %, ±3,2 pp) / 53,7 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 61,7 % utan hybrid ML-KEM (95% CI: 55,3 % – 68,1 %, ±6,4 pp) / 38,3 % med hybrid ML-KEM.
- **Viktad uppskattning på organisationsnivå:** Hos 57,4 % av organisationerna med minst en testad digital tjänst använde ingen av de testade tjänsterna hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess urvalsvikt (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

Se även [riksrapporten för Sverige](https://talva.dev/pqc-index/se-sweden/2026-12-14).

## Uppdelning per tjänstetyp (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 46 | 52,2 % (24) | 32,6 % (15) | 15,2 % (7) | 47,8 % (22) |
| API:er & applikationer | 18 | 27,8 % (5) | 66,7 % (12) | 5,6 % (1) | 72,2 % (13) |
| VPN & fjärråtkomst | 21 | 19,0 % (4) | 57,1 % (12) | 23,8 % (5) | 81,0 % (17) |
| Webbmejl & Exchange | 56 | 37,5 % (21) | 48,2 % (27) | 14,3 % (8) | 62,5 % (35) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Uppdelning per organisationstyp (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 393 | 54,7 % (215) | 36,4 % (143) | 8,9 % (35) | 45,3 % (178) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 117 | 41,0 % (48) | 47,9 % (56) | 11,1 % (13) | 59,0 % (69) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 54 | 44,4 % (24) | 48,1 % (26) | 7,4 % (4) | 55,6 % (30) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 34 | 26,5 % (9) | 41,2 % (14) | 32,4 % (11) | 73,5 % (25) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Uppdelning per bransch (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 39 | 41,0 % (16) | 48,7 % (19) | 10,3 % (4) | 59,0 % (23) |
| Offentlig sektor & kommuner (Digitala tjänster) | 32 | 28,1 % (9) | 37,5 % (12) | 34,4 % (11) | 71,9 % (23) |
| Sjukvård & life science (Hemsidor) | 45 | 55,6 % (25) | 37,8 % (17) | 6,7 % (3) | 44,4 % (20) |
| Sjukvård & life science (Digitala tjänster) | 15 | 60,0 % (9) | 26,7 % (4) | 13,3 % (2) | 40,0 % (6) |
| Teknik, industri & övriga branscher (Hemsidor) | 342 | 53,8 % (184) | 37,4 % (128) | 8,8 % (30) | 46,2 % (158) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 103 | 37,9 % (39) | 51,5 % (53) | 10,7 % (11) | 62,1 % (64) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 920 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `5d92a3c9621334a40d1eb4fd`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (133 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (18 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 49 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 43,8 % (219) · Nordic/Managed Webhost: 19,8 % (99) · No MX: 14,4 % (72) · Other Third-Party MX: 9,8 % (49) · Google Workspace: 5,8 % (29) · Self-Hosted Domain MX: 5,6 % (28) · Cloud Email Security Gateway: 0,8 % (4).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (91 av 500 i urvalet) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (37,1 %, 56 av 151). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Södermanlands län — 2026-12-14.](https://talva.dev/pqc-index/se122-sodermanlands-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
