# Postkvantskydd i Skåne län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Skåne län (`SE224`, `se224-skane-lan`)
- **Release ID:** `se224-skane-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:42Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se224-skane-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se224-skane-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Skåne län. 114 av 213 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 55,9 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 127 av 469 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **54,8 %** med hybrid ML-KEM / **45,2 %** utan hybrid ML-KEM. Observerat i urvalet: 273 med hybrid ML-KEM, 171 klassisk TLS 1.3 (40,8 %), 25 äldre TLS ≤ 1.2 (4,4 %) av 469 nåbara hemsidor (500 i urvalet, 31 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **44,1 %** med hybrid ML-KEM / **55,9 %** utan hybrid ML-KEM. Observerat i urvalet: 99 med hybrid ML-KEM, 85 klassisk TLS 1.3 (45,3 %), 29 äldre TLS ≤ 1.2 (10,6 %) av 213 nåbara domänbundna digitala tjänster hos 127 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +10,7 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 469 | 54,8 % (273) | 40,8 % (171) | 4,4 % (25) | 45,2 % (196) |
| Digitala tjänster (domänbundna subdomäner) | 213 | 44,1 % (99) | 45,3 % (85) | 10,6 % (29) | 55,9 % (114) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,2 % utan hybrid ML-KEM (95% CI: 40,1 % – 50,3 %, ±5.1 pp) / 54,8 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 55,9 % utan hybrid ML-KEM (95% CI: 45,4 % – 66,4 %, ±10.5 pp) / 44,1 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 55,1 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 19 | 47,4 % (9) | 31,6 % (6) | 21,1 % (4) | 52,6 % (10) |
| Portaler & e-tjänster | 63 | 47,6 % (30) | 38,1 % (24) | 14,3 % (9) | 52,4 % (33) |
| API:er & applikationer | 34 | 61,8 % (21) | 23,5 % (8) | 14,7 % (5) | 38,2 % (13) |
| VPN & fjärråtkomst | 33 | 30,3 % (10) | 45,5 % (15) | 24,2 % (8) | 69,7 % (23) |
| Webbmejl & Exchange | 64 | 45,3 % (29) | 50,0 % (32) | 4,7 % (3) | 54,7 % (35) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 394 | 57,6 % (227) | 37,6 % (148) | 4,8 % (19) | 42,4 % (167) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 182 | 47,8 % (87) | 38,5 % (70) | 13,7 % (25) | 52,2 % (95) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 63 | 60,3 % (38) | 33,3 % (21) | 6,3 % (4) | 39,7 % (25) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 28 | 42,9 % (12) | 42,9 % (12) | 14,3 % (4) | 57,1 % (16) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 41 | 65,9 % (27) | 29,3 % (12) | 4,9 % (2) | 34,1 % (14) |
| Offentlig sektor & kommuner (Digitala tjänster) | 18 | 33,3 % (6) | 44,4 % (8) | 22,2 % (4) | 66,7 % (12) |
| Sjukvård & life science (Hemsidor) | 45 | 55,6 % (25) | 42,2 % (19) | 2,2 % (1) | 44,4 % (20) |
| Sjukvård & life science (Digitala tjänster) | 17 | 41,2 % (7) | 58,8 % (10) | 0,0 % (0) | 58,8 % (10) |
| Teknik, industri & övriga branscher (Hemsidor) | 351 | 58,1 % (204) | 36,5 % (128) | 5,4 % (19) | 41,9 % (147) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 157 | 45,2 % (71) | 38,9 % (61) | 15,9 % (25) | 54,8 % (86) |
| Utbildning & forskning (Hemsidor) | 20 | 55,0 % (11) | 35,0 % (7) | 10,0 % (2) | 45,0 % (9) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 6 095 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `e97fd81e4ffc98c4e17ca39f`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (191 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (22 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 73 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 45,4 % (227) · Nordic/Managed Webhost: 17,8 % (89) · Google Workspace: 11,8 % (59) · Other Third-Party MX: 10,6 % (53) · No MX: 8,0 % (40) · Self-Hosted Domain MX: 4,8 % (24) · Cloud Email Security Gateway: 1,6 % (8).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (127 av 469 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (30,0 %, 64 av 213). Jämförelse: *Webbmejl & Exchange* har 45,3 % med hybrid ML-KEM (4,7 % äldre TLS ≤ 1.2), medan övriga 149 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 47,0 % med hybrid ML-KEM (17,4 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Skåne län — 2026-12-14.](https://talva.dev/pqc-index/se224-skane-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
