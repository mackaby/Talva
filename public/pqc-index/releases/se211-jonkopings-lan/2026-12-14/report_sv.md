# Postkvantskydd i Jönköpings län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Jönköpings län (`SE211`, `se211-jonkopings-lan`)
- **Release ID:** `se211-jonkopings-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:53Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se211-jonkopings-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Jönköpings län. 152 av 227 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 67,4 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 125 av 463 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **52,6 %** med hybrid ML-KEM / **47,4 %** utan hybrid ML-KEM. Observerat i urvalet: 245 med hybrid ML-KEM, 185 klassisk TLS 1.3 (40,9 %), 33 äldre TLS ≤ 1.2 (6,5 %) av 463 nåbara hemsidor (500 i urvalet, 37 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **32,6 %** med hybrid ML-KEM / **67,4 %** utan hybrid ML-KEM. Observerat i urvalet: 75 med hybrid ML-KEM, 96 klassisk TLS 1.3 (48,1 %), 56 äldre TLS ≤ 1.2 (19,3 %) av 227 nåbara domänbundna digitala tjänster hos 125 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +20,0 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 463 | 52,6 % (245) | 40,9 % (185) | 6,5 % (33) | 47,4 % (218) |
| Digitala tjänster (domänbundna subdomäner) | 227 | 32,6 % (75) | 48,1 % (96) | 19,3 % (56) | 67,4 % (152) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 47,4 % utan hybrid ML-KEM (95% CI: 42,7 % – 52,1 %, ±4.7 pp) / 52,6 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 67,4 % utan hybrid ML-KEM (95% CI: 60,6 % – 74,2 %, ±6.8 pp) / 32,6 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 57,9 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 25 | 32,0 % (8) | 24,0 % (6) | 44,0 % (11) | 68,0 % (17) |
| Portaler & e-tjänster | 56 | 23,2 % (13) | 44,6 % (25) | 32,1 % (18) | 76,8 % (43) |
| API:er & applikationer | 41 | 26,8 % (11) | 53,7 % (22) | 19,5 % (8) | 73,2 % (30) |
| VPN & fjärråtkomst | 54 | 35,2 % (19) | 35,2 % (19) | 29,6 % (16) | 64,8 % (35) |
| Webbmejl & Exchange | 51 | 47,1 % (24) | 47,1 % (24) | 5,9 % (3) | 52,9 % (27) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 391 | 55,0 % (215) | 38,9 % (152) | 6,1 % (24) | 45,0 % (176) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 162 | 34,0 % (55) | 46,3 % (75) | 19,8 % (32) | 66,0 % (107) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 65 | 41,5 % (27) | 46,2 % (30) | 12,3 % (8) | 58,5 % (38) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 65 | 30,8 % (20) | 32,3 % (21) | 36,9 % (24) | 69,2 % (45) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 52 | 36,5 % (19) | 48,1 % (25) | 15,4 % (8) | 63,5 % (33) |
| Offentlig sektor & kommuner (Digitala tjänster) | 60 | 30,0 % (18) | 30,0 % (18) | 40,0 % (24) | 70,0 % (42) |
| Sjukvård & life science (Hemsidor) | 25 | 64,0 % (16) | 32,0 % (8) | 4,0 % (1) | 36,0 % (9) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 366 | 54,4 % (199) | 39,1 % (143) | 6,6 % (24) | 45,6 % (167) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 155 | 33,5 % (52) | 45,8 % (71) | 20,6 % (32) | 66,5 % (103) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 1 516 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `e489e8e9babb993381fc3150`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (203 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (24 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 55 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 52,6 % (263) · Nordic/Managed Webhost: 14,6 % (73) · Other Third-Party MX: 12,8 % (64) · No MX: 10,8 % (54) · Google Workspace: 4,0 % (20) · Self-Hosted Domain MX: 4,0 % (20) · Cloud Email Security Gateway: 1,2 % (6).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (125 av 463 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (24,7 %, 56 av 227). Jämförelse: *Webbmejl & Exchange* har 47,1 % med hybrid ML-KEM (5,9 % äldre TLS ≤ 1.2), medan övriga 176 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 29,0 % med hybrid ML-KEM (30,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Jönköpings län — 2026-12-14.](https://talva.dev/pqc-index/se211-jonkopings-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
