# Postkvantskydd i Stockholms län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

**Rättelse (2026-12-14)** · Vi har rättat AI-underlaget. Tjänsterna räknas bland alla utvalda organisationer. Andelen på organisationsnivå avser organisationer där ingen av de testade tjänsterna använde hybrid ML-KEM. Mätvärdena är oförändrade.

## Metadata & källor
- **Region:** Stockholms län (`SE110`, `se110-stockholms-lan`)
- **Release ID:** `se110-stockholms-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:42Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Stockholms län. 120 av 250 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Det motsvarar 48,0 % i urvalet. Den viktade uppskattningen för regionen är 48,9 % (95 % KI 40,2 %–57,6 %).

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 133 av 500 organisationer i urvalet — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **63,1 %** med hybrid ML-KEM / **36,9 %** utan hybrid ML-KEM.
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **51,1 %** med hybrid ML-KEM / **48,9 %** utan hybrid ML-KEM.
- **Skillnad i andel utan hybrid ML-KEM** (digitala tjänster minus hemsidor): +12,0 procentenheter. Skillnaden kan bero på urvalet.

### Observerade antal och andelar i urvalet (oviktade)

Hemsidor som inte gick att nå (32) ingår inte i andelarna.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 468 | 64,5 % (302) | 30,6 % (143) | 4,9 % (23) | 35,5 % (166) |
| Digitala tjänster (domänbundna subdomäner) | 250 | 52,0 % (130) | 32,8 % (82) | 15,2 % (38) | 48,0 % (120) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 36,9 % utan hybrid ML-KEM (95% CI: 32,4 % – 41,4 %, ±4,5 pp) / 63,1 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 48,9 % utan hybrid ML-KEM (95% CI: 40,2 % – 57,6 %, ±8,7 pp) / 51,1 % med hybrid ML-KEM.
- **Viktad uppskattning på organisationsnivå:** Hos 45,2 % av organisationerna med minst en testad digital tjänst använde ingen av de testade tjänsterna hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess urvalsvikt (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

Se även [riksrapporten för Sverige](https://talva.dev/pqc-index/se-sweden/2026-12-14).

## Uppdelning per tjänstetyp (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 22 | 50,0 % (11) | 22,7 % (5) | 27,3 % (6) | 50,0 % (11) |
| Portaler & e-tjänster | 73 | 64,4 % (47) | 19,2 % (14) | 16,4 % (12) | 35,6 % (26) |
| API:er & applikationer | 68 | 55,9 % (38) | 27,9 % (19) | 16,2 % (11) | 44,1 % (30) |
| VPN & fjärråtkomst | 31 | 25,8 % (8) | 48,4 % (15) | 25,8 % (8) | 74,2 % (23) |
| Webbmejl & Exchange | 56 | 46,4 % (26) | 51,8 % (29) | 1,8 % (1) | 53,6 % (30) |

## Uppdelning per organisationstyp (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 18 | 77,8 % (14) | 11,1 % (2) | 11,1 % (2) | 22,2 % (4) |
| Storbolag / enterprise (Digitala tjänster) | 24 | 50,0 % (12) | 20,8 % (5) | 29,2 % (7) | 50,0 % (12) |
| Små & medelstora företag (SMF) (Hemsidor) | 397 | 64,7 % (257) | 31,2 % (124) | 4,0 % (16) | 35,3 % (140) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 197 | 55,3 % (109) | 33,5 % (66) | 11,2 % (22) | 44,7 % (88) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 53 | 58,5 % (31) | 32,1 % (17) | 9,4 % (5) | 41,5 % (22) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 29 | 31,0 % (9) | 37,9 % (11) | 31,0 % (9) | 69,0 % (20) |

## Uppdelning per bransch (oviktat urval)

*Delgrupperna visar oviktade resultat i urvalet. I små grupper kan enstaka observationer påverka andelen mycket. Flera tjänster kan tillhöra samma organisation.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 33 | 60,6 % (20) | 33,3 % (11) | 6,1 % (2) | 39,4 % (13) |
| Offentlig sektor & kommuner (Digitala tjänster) | 26 | 34,6 % (9) | 30,8 % (8) | 34,6 % (9) | 65,4 % (17) |
| Sjukvård & life science (Hemsidor) | 44 | 68,2 % (30) | 29,5 % (13) | 2,3 % (1) | 31,8 % (14) |
| Sjukvård & life science (Digitala tjänster) | 21 | 52,4 % (11) | 19,0 % (4) | 28,6 % (6) | 47,6 % (10) |
| Bank, finans & försäkring (Hemsidor) | 21 | 42,9 % (9) | 42,9 % (9) | 14,3 % (3) | 57,1 % (12) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 353 | 66,3 % (234) | 29,7 % (105) | 4,0 % (14) | 33,7 % (119) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 187 | 54,5 % (102) | 34,2 % (64) | 11,2 % (21) | 45,5 % (85) |
| Utbildning & forskning (Hemsidor) | 17 | 52,9 % (9) | 29,4 % (5) | 17,6 % (3) | 47,1 % (8) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15). De ingår i totalsiffrorna, så de synliga raderna kan summera till ett lägre antal.*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 13 797 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (2 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `abbb64c2ffa7468d6b4f0593`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (221 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (29 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 54 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 44,0 % (220) · Google Workspace: 17,8 % (89) · Nordic/Managed Webhost: 15,0 % (75) · No MX: 9,8 % (49) · Other Third-Party MX: 7,4 % (37) · Self-Hosted Domain MX: 4,4 % (22) · Cloud Email Security Gateway: 1,6 % (8).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (133 av 500 i urvalet) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (29,2 %, 73 av 250). Jämförelse: *Webbmejl & Exchange* har 46,4 % med hybrid ML-KEM (1,8 % äldre TLS ≤ 1.2), medan övriga 194 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 53,6 % med hybrid ML-KEM (19,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Stockholms län — 2026-12-14.](https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
