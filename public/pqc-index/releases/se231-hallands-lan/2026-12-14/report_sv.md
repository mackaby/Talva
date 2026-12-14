# Postkvantskydd i Hallands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

**Rättelse (2026-12-14)** · Vi har rättat AI-underlaget. Tjänsterna räknas bland alla utvalda organisationer. Andelen på organisationsnivå avser organisationer där ingen av de testade tjänsterna använde hybrid ML-KEM. Mätvärdena är oförändrade.

## Metadata & källor
- **Region:** Hallands län (`SE231`, `se231-hallands-lan`)
- **Release ID:** `se231-hallands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:39Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se231-hallands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se231-hallands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se231-hallands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se231-hallands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se231-hallands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Hallands län. 121 av 211 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Det motsvarar 57,3 % i urvalet. Den viktade uppskattningen för regionen är 51,2 % (95 % KI 43,8 %–58,6 %).

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 126 av 500 organisationer i urvalet — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **55,0 %** med hybrid ML-KEM / **45,0 %** utan hybrid ML-KEM.
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **48,8 %** med hybrid ML-KEM / **51,2 %** utan hybrid ML-KEM.
- **Skillnad i andel utan hybrid ML-KEM** (digitala tjänster minus hemsidor): +6,2 procentenheter. Skillnaden kan bero på urvalet.

### Observerade antal och andelar i urvalet (oviktade)

Hemsidor som inte gick att nå (46) ingår inte i andelarna.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 454 | 55,3 % (251) | 37,0 % (168) | 7,7 % (35) | 44,7 % (203) |
| Digitala tjänster (domänbundna subdomäner) | 211 | 42,7 % (90) | 42,2 % (89) | 15,2 % (32) | 57,3 % (121) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,0 % utan hybrid ML-KEM (95% CI: 40,9 % – 49,1 %, ±4,1 pp) / 55,0 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 51,2 % utan hybrid ML-KEM (95% CI: 43,8 % – 58,6 %, ±7,4 pp) / 48,8 % med hybrid ML-KEM.
- **Viktad uppskattning på organisationsnivå:** Hos 53,3 % av organisationerna med minst en testad digital tjänst använde ingen av de testade tjänsterna hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess urvalsvikt (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

Se även [riksrapporten för Sverige](https://talva.dev/pqc-index/se-sweden/2026-12-14).

## Uppdelning per tjänstetyp (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 56 | 37,5 % (21) | 48,2 % (27) | 14,3 % (8) | 62,5 % (35) |
| API:er & applikationer | 29 | 48,3 % (14) | 37,9 % (11) | 13,8 % (4) | 51,7 % (15) |
| VPN & fjärråtkomst | 42 | 11,9 % (5) | 57,1 % (24) | 31,0 % (13) | 88,1 % (37) |
| Webbmejl & Exchange | 70 | 65,7 % (46) | 30,0 % (21) | 4,3 % (3) | 34,3 % (24) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Uppdelning per organisationstyp (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 400 | 56,2 % (225) | 36,8 % (147) | 7,0 % (28) | 43,8 % (175) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 174 | 46,0 % (80) | 42,0 % (73) | 12,1 % (21) | 54,0 % (94) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 47 | 48,9 % (23) | 40,4 % (19) | 10,6 % (5) | 51,1 % (24) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 34 | 26,5 % (9) | 44,1 % (15) | 29,4 % (10) | 73,5 % (25) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Uppdelning per bransch (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 39 | 51,3 % (20) | 38,5 % (15) | 10,3 % (4) | 48,7 % (19) |
| Offentlig sektor & kommuner (Digitala tjänster) | 28 | 28,6 % (8) | 42,9 % (12) | 28,6 % (8) | 71,4 % (20) |
| Sjukvård & life science (Hemsidor) | 34 | 41,2 % (14) | 50,0 % (17) | 8,8 % (3) | 58,8 % (20) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 364 | 56,0 % (204) | 36,5 % (133) | 7,4 % (27) | 44,0 % (160) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 161 | 48,4 % (78) | 39,1 % (63) | 12,4 % (20) | 51,6 % (83) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 1 361 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (5 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `b477bd955216704c45f2194f`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (185 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (26 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 65 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 48,8 % (244) · Nordic/Managed Webhost: 19,6 % (98) · No MX: 10,8 % (54) · Other Third-Party MX: 10,4 % (52) · Google Workspace: 6,8 % (34) · Self-Hosted Domain MX: 3,0 % (15) · Cloud Email Security Gateway: 0,6 % (3).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (126 av 500 i urvalet) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (33,2 %, 70 av 211). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Hallands län — 2026-12-14.](https://talva.dev/pqc-index/se231-hallands-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
