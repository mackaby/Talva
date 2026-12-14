# Postkvantskydd i Gotlands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

**Rättelse (2026-12-14)** · Vi har rättat AI-underlaget. Tjänsterna räknas bland alla utvalda organisationer. Andelen på organisationsnivå avser organisationer där ingen av de testade tjänsterna använde hybrid ML-KEM. Mätvärdena är oförändrade.

## Metadata & källor
- **Region:** Gotlands län (`SE214`, `se214-gotlands-lan`)
- **Release ID:** `se214-gotlands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:10Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se214-gotlands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se214-gotlands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se214-gotlands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se214-gotlands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se214-gotlands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Gotlands län. 33 av 55 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Det motsvarar 60,0 % i urvalet. Den viktade uppskattningen för regionen är 59,9 % (95 % KI 50,1 %–69,7 %).

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 33 av 181 organisationer i urvalet — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **54,2 %** med hybrid ML-KEM / **45,8 %** utan hybrid ML-KEM.
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **40,1 %** med hybrid ML-KEM / **59,9 %** utan hybrid ML-KEM.
- **Skillnad i andel utan hybrid ML-KEM** (digitala tjänster minus hemsidor): +14,1 procentenheter. Skillnaden kan bero på urvalet.

### Observerade antal och andelar i urvalet (oviktade)

Hemsidor som inte gick att nå (17) ingår inte i andelarna.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 164 | 54,3 % (89) | 40,2 % (66) | 5,5 % (9) | 45,7 % (75) |
| Digitala tjänster (domänbundna subdomäner) | 55 | 40,0 % (22) | 41,8 % (23) | 18,2 % (10) | 60,0 % (33) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,8 % utan hybrid ML-KEM (95% CI: 41,5 % – 50,1 %, ±4,3 pp) / 54,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 59,9 % utan hybrid ML-KEM (95% CI: 50,1 % – 69,7 %, ±9,8 pp) / 40,1 % med hybrid ML-KEM.
- **Viktad uppskattning på organisationsnivå:** Hos 58,7 % av organisationerna med minst en testad digital tjänst använde ingen av de testade tjänsterna hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess urvalsvikt (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

Se även [riksrapporten för Sverige](https://talva.dev/pqc-index/se-sweden/2026-12-14).

## Uppdelning per tjänstetyp (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Webbmejl & Exchange | 32 | 46,9 % (15) | 43,8 % (14) | 9,4 % (3) | 53,1 % (17) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Uppdelning per organisationstyp (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 148 | 54,7 % (81) | 40,5 % (60) | 4,7 % (7) | 45,3 % (67) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 51 | 43,1 % (22) | 39,2 % (20) | 17,6 % (9) | 56,9 % (29) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 16 | 50,0 % (8) | 37,5 % (6) | 12,5 % (2) | 50,0 % (8) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Uppdelning per bransch (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Teknik, industri & övriga branscher (Hemsidor) | 136 | 53,7 % (73) | 41,9 % (57) | 4,4 % (6) | 46,3 % (63) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 51 | 43,1 % (22) | 39,2 % (20) | 17,6 % (9) | 56,9 % (29) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 181 utvalda via disproportionerligt stratifierat slumpurval ur 261 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (181 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (9 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `77b05874e347f863e6a4bb03`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (53 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (2 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 7 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 181):** Nordic/Managed Webhost: 29,3 % (53) · Microsoft 365: 27,1 % (49) · No MX: 16,0 % (29) · Other Third-Party MX: 15,5 % (28) · Self-Hosted Domain MX: 7,7 % (14) · Google Workspace: 4,4 % (8).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (33 av 181 i urvalet) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (58,2 %, 32 av 55). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Gotlands län — 2026-12-14.](https://talva.dev/pqc-index/se214-gotlands-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
