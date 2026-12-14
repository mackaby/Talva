# Postkvantskydd i Norrbottens län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Norrbottens län (`SE332`, `se332-norrbottens-lan`)
- **Release ID:** `se332-norrbottens-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:45Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se332-norrbottens-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Norrbottens län. 120 av 171 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 70,7 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 98 av 453 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **56,4 %** med hybrid ML-KEM / **43,6 %** utan hybrid ML-KEM. Observerat i urvalet: 257 med hybrid ML-KEM, 183 klassisk TLS 1.3 (40,6 %), 13 äldre TLS ≤ 1.2 (3,0 %) av 453 nåbara hemsidor (500 i urvalet, 47 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **29,3 %** med hybrid ML-KEM / **70,7 %** utan hybrid ML-KEM. Observerat i urvalet: 51 med hybrid ML-KEM, 81 klassisk TLS 1.3 (47,8 %), 39 äldre TLS ≤ 1.2 (22,8 %) av 171 nåbara domänbundna digitala tjänster hos 98 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +27,1 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 453 | 56,4 % (257) | 40,6 % (183) | 3,0 % (13) | 43,6 % (196) |
| Digitala tjänster (domänbundna subdomäner) | 171 | 29,3 % (51) | 47,8 % (81) | 22,8 % (39) | 70,7 % (120) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 43,6 % utan hybrid ML-KEM (95% CI: 40,5 % – 46,7 %, ±3.1 pp) / 56,4 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 70,7 % utan hybrid ML-KEM (95% CI: 64,9 % – 76,5 %, ±5.8 pp) / 29,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 62,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 20 | 15,0 % (3) | 50,0 % (10) | 35,0 % (7) | 85,0 % (17) |
| Portaler & e-tjänster | 52 | 38,5 % (20) | 36,5 % (19) | 25,0 % (13) | 61,5 % (32) |
| API:er & applikationer | 16 | 31,3 % (5) | 37,5 % (6) | 31,3 % (5) | 68,8 % (11) |
| VPN & fjärråtkomst | 39 | 23,1 % (9) | 48,7 % (19) | 28,2 % (11) | 76,9 % (30) |
| Webbmejl & Exchange | 44 | 31,8 % (14) | 61,4 % (27) | 6,8 % (3) | 68,2 % (30) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 397 | 55,7 % (221) | 41,1 % (163) | 3,3 % (13) | 44,3 % (176) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 126 | 27,0 % (34) | 48,4 % (61) | 24,6 % (31) | 73,0 % (92) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 53 | 62,3 % (33) | 37,7 % (20) | 0,0 % (0) | 37,7 % (20) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 40 | 35,0 % (14) | 45,0 % (18) | 20,0 % (8) | 65,0 % (26) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 42 | 59,5 % (25) | 40,5 % (17) | 0,0 % (0) | 40,5 % (17) |
| Offentlig sektor & kommuner (Digitala tjänster) | 36 | 36,1 % (13) | 44,4 % (16) | 19,4 % (7) | 63,9 % (23) |
| Sjukvård & life science (Hemsidor) | 33 | 48,5 % (16) | 45,5 % (15) | 6,1 % (2) | 51,5 % (17) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 355 | 56,3 % (200) | 40,6 % (144) | 3,1 % (11) | 43,7 % (155) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 124 | 28,2 % (35) | 49,2 % (61) | 22,6 % (28) | 71,8 % (89) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 884 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `e4aec72e34730827b201e60c`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (153 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (18 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 63 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 51,2 % (256) · No MX: 15,6 % (78) · Nordic/Managed Webhost: 14,6 % (73) · Other Third-Party MX: 9,8 % (49) · Google Workspace: 6,8 % (34) · Self-Hosted Domain MX: 2,0 % (10).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (98 av 453 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (30,4 %, 52 av 171). Jämförelse: *Webbmejl & Exchange* har 31,8 % med hybrid ML-KEM (6,8 % äldre TLS ≤ 1.2), medan övriga 127 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 29,1 % med hybrid ML-KEM (28,3 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Norrbottens län — 2026-12-14.](https://talva.dev/pqc-index/se332-norrbottens-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
