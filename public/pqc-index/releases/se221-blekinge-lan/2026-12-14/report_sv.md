# Postkvantskydd i Blekinge län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Blekinge län (`SE221`, `se221-blekinge-lan`)
- **Release ID:** `se221-blekinge-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:41Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se221-blekinge-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se221-blekinge-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Blekinge län. 84 av 122 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 68,7 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 78 av 311 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **47,0 %** med hybrid ML-KEM / **53,0 %** utan hybrid ML-KEM. Observerat i urvalet: 146 med hybrid ML-KEM, 155 klassisk TLS 1.3 (49,8 %), 10 äldre TLS ≤ 1.2 (3,2 %) av 311 nåbara hemsidor (345 i urvalet, 34 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **31,3 %** med hybrid ML-KEM / **68,7 %** utan hybrid ML-KEM. Observerat i urvalet: 38 med hybrid ML-KEM, 67 klassisk TLS 1.3 (54,8 %), 17 äldre TLS ≤ 1.2 (13,9 %) av 122 nåbara domänbundna digitala tjänster hos 78 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +15,7 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 311 | 47,0 % (146) | 49,8 % (155) | 3,2 % (10) | 53,0 % (165) |
| Digitala tjänster (domänbundna subdomäner) | 122 | 31,3 % (38) | 54,8 % (67) | 13,9 % (17) | 68,7 % (84) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 53,0 % utan hybrid ML-KEM (95% CI: 50,0 % – 56,0 %, ±3.0 pp) / 47,0 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 68,7 % utan hybrid ML-KEM (95% CI: 63,2 % – 74,2 %, ±5.5 pp) / 31,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 66,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 24 | 50,0 % (12) | 29,2 % (7) | 20,8 % (5) | 50,0 % (12) |
| VPN & fjärråtkomst | 23 | 8,7 % (2) | 73,9 % (17) | 17,4 % (4) | 91,3 % (21) |
| Webbmejl & Exchange | 58 | 22,4 % (13) | 63,8 % (37) | 13,8 % (8) | 77,6 % (45) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 279 | 45,5 % (127) | 50,9 % (142) | 3,6 % (10) | 54,5 % (152) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 91 | 26,4 % (24) | 59,3 % (54) | 14,3 % (13) | 73,6 % (67) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 29 | 58,6 % (17) | 41,4 % (12) | 0,0 % (0) | 41,4 % (12) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 25 | 40,0 % (10) | 44,0 % (11) | 16,0 % (4) | 60,0 % (15) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 26 | 53,8 % (14) | 46,2 % (12) | 0,0 % (0) | 46,2 % (12) |
| Offentlig sektor & kommuner (Digitala tjänster) | 19 | 26,3 % (5) | 52,6 % (10) | 21,1 % (4) | 73,7 % (14) |
| Sjukvård & life science (Hemsidor) | 31 | 61,3 % (19) | 38,7 % (12) | 0,0 % (0) | 38,7 % (12) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 243 | 43,2 % (105) | 52,7 % (128) | 4,1 % (10) | 56,8 % (138) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 86 | 30,2 % (26) | 54,7 % (47) | 15,1 % (13) | 69,8 % (60) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 345 utvalda via disproportionerligt stratifierat slumpurval ur 496 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (345 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (6 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `cf85150a693cfa6fb6743021`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (111 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (11 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 19 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 345):** Microsoft 365: 32,8 % (113) · Nordic/Managed Webhost: 20,3 % (70) · Other Third-Party MX: 18,6 % (64) · No MX: 13,0 % (45) · Google Workspace: 9,3 % (32) · Self-Hosted Domain MX: 5,5 % (19) · Cloud Email Security Gateway: 0,6 % (2).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (78 av 311 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (47,5 %, 58 av 122). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Blekinge län — 2026-12-14.](https://talva.dev/pqc-index/se221-blekinge-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
