# Postkvantskydd i Kronobergs län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Kronobergs län (`SE212`, `se212-kronobergs-lan`)
- **Release ID:** `se212-kronobergs-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:32Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se212-kronobergs-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se212-kronobergs-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Kronobergs län. 112 av 192 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 57,3 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 128 av 468 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **54,8 %** med hybrid ML-KEM / **45,2 %** utan hybrid ML-KEM. Observerat i urvalet: 257 med hybrid ML-KEM, 193 klassisk TLS 1.3 (41,6 %), 18 äldre TLS ≤ 1.2 (3,6 %) av 468 nåbara hemsidor (500 i urvalet, 32 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **42,7 %** med hybrid ML-KEM / **57,3 %** utan hybrid ML-KEM. Observerat i urvalet: 80 med hybrid ML-KEM, 73 klassisk TLS 1.3 (37,8 %), 39 äldre TLS ≤ 1.2 (19,5 %) av 192 nåbara domänbundna digitala tjänster hos 128 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +12,1 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 468 | 54,8 % (257) | 41,6 % (193) | 3,6 % (18) | 45,2 % (211) |
| Digitala tjänster (domänbundna subdomäner) | 192 | 42,7 % (80) | 37,8 % (73) | 19,5 % (39) | 57,3 % (112) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,2 % utan hybrid ML-KEM (95% CI: 42,3 % – 48,1 %, ±2.9 pp) / 54,8 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 57,3 % utan hybrid ML-KEM (95% CI: 51,9 % – 62,7 %, ±5.4 pp) / 42,7 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 58,1 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 49 | 46,9 % (23) | 32,7 % (16) | 20,4 % (10) | 53,1 % (26) |
| API:er & applikationer | 23 | 39,1 % (9) | 39,1 % (9) | 21,7 % (5) | 60,9 % (14) |
| VPN & fjärråtkomst | 37 | 21,6 % (8) | 40,5 % (15) | 37,8 % (14) | 78,4 % (29) |
| Webbmejl & Exchange | 70 | 52,9 % (37) | 38,6 % (27) | 8,6 % (6) | 47,1 % (33) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 428 | 53,7 % (230) | 43,0 % (184) | 3,3 % (14) | 46,3 % (198) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 161 | 41,0 % (66) | 39,1 % (63) | 19,9 % (32) | 59,0 % (95) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 37 | 70,3 % (26) | 18,9 % (7) | 10,8 % (4) | 29,7 % (11) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 24 | 33,3 % (8) | 41,7 % (10) | 25,0 % (6) | 66,7 % (16) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 29 | 72,4 % (21) | 13,8 % (4) | 13,8 % (4) | 27,6 % (8) |
| Offentlig sektor & kommuner (Digitala tjänster) | 19 | 42,1 % (8) | 26,3 % (5) | 31,6 % (6) | 57,9 % (11) |
| Sjukvård & life science (Hemsidor) | 38 | 55,3 % (21) | 44,7 % (17) | 0,0 % (0) | 44,7 % (17) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 385 | 53,5 % (206) | 42,9 % (165) | 3,6 % (14) | 46,5 % (179) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 155 | 43,2 % (67) | 37,4 % (58) | 19,4 % (30) | 56,8 % (88) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 841 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (5 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `d8a65a5c83ffe51fa796467e`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (178 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (14 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 65 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 46,6 % (233) · Nordic/Managed Webhost: 20,0 % (100) · No MX: 12,2 % (61) · Other Third-Party MX: 9,2 % (46) · Google Workspace: 6,4 % (32) · Self-Hosted Domain MX: 4,4 % (22) · Cloud Email Security Gateway: 1,2 % (6).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (128 av 468 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (36,5 %, 70 av 192). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Kronobergs län — 2026-12-14.](https://talva.dev/pqc-index/se212-kronobergs-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
