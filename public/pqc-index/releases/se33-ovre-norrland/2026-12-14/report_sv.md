# Postkvantskydd i Övre Norrland (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Övre Norrland (`SE33`, `se33-ovre-norrland`)
- **Release ID:** `se33-ovre-norrland/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:58Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se33-ovre-norrland/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se33-ovre-norrland/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Övre Norrland. 231 av 357 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 64,2 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 213 av 907 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **59,6 %** med hybrid ML-KEM / **40,4 %** utan hybrid ML-KEM. Observerat i urvalet: 540 med hybrid ML-KEM, 332 klassisk TLS 1.3 (36,7 %), 35 äldre TLS ≤ 1.2 (3,6 %) av 907 nåbara hemsidor (1 000 i urvalet, 93 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **35,8 %** med hybrid ML-KEM / **64,2 %** utan hybrid ML-KEM. Observerat i urvalet: 126 med hybrid ML-KEM, 167 klassisk TLS 1.3 (47,0 %), 64 äldre TLS ≤ 1.2 (17,2 %) av 357 nåbara domänbundna digitala tjänster hos 213 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +23,8 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 907 | 59,6 % (540) | 36,7 % (332) | 3,6 % (35) | 40,4 % (367) |
| Digitala tjänster (domänbundna subdomäner) | 357 | 35,8 % (126) | 47,0 % (167) | 17,2 % (64) | 64,2 % (231) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 40,4 % utan hybrid ML-KEM (95% CI: 38,2 % – 42,6 %, ±2.2 pp) / 59,6 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 64,2 % utan hybrid ML-KEM (95% CI: 59,8 % – 68,6 %, ±4.4 pp) / 35,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 59,0 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 34 | 29,4 % (10) | 47,1 % (16) | 23,5 % (8) | 70,6 % (24) |
| Portaler & e-tjänster | 105 | 36,2 % (38) | 43,8 % (46) | 20,0 % (21) | 63,8 % (67) |
| API:er & applikationer | 38 | 42,1 % (16) | 36,8 % (14) | 21,1 % (8) | 57,9 % (22) |
| VPN & fjärråtkomst | 70 | 24,3 % (17) | 50,0 % (35) | 25,7 % (18) | 75,7 % (53) |
| Webbmejl & Exchange | 110 | 40,9 % (45) | 50,9 % (56) | 8,2 % (9) | 59,1 % (65) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 785 | 59,6 % (468) | 36,4 % (286) | 3,9 % (31) | 40,4 % (317) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 267 | 37,8 % (101) | 44,2 % (118) | 18,0 % (48) | 62,2 % (166) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 114 | 58,8 % (67) | 38,6 % (44) | 2,6 % (3) | 41,2 % (47) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 82 | 24,4 % (20) | 57,3 % (47) | 18,3 % (15) | 75,6 % (62) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 89 | 56,2 % (50) | 40,4 % (36) | 3,4 % (3) | 43,8 % (39) |
| Offentlig sektor & kommuner (Digitala tjänster) | 73 | 26,0 % (19) | 54,8 % (40) | 19,2 % (14) | 74,0 % (54) |
| Sjukvård & life science (Hemsidor) | 64 | 53,1 % (34) | 39,1 % (25) | 7,8 % (5) | 46,9 % (30) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Bank, finans & försäkring (Hemsidor) | 28 | 57,1 % (16) | 39,3 % (11) | 3,6 % (1) | 42,9 % (12) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 702 | 60,4 % (424) | 35,9 % (252) | 3,7 % (26) | 39,6 % (278) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 254 | 37,8 % (96) | 44,9 % (114) | 17,3 % (44) | 62,2 % (158) |
| Utbildning & forskning (Hemsidor) | 24 | 66,7 % (16) | 33,3 % (8) | 0,0 % (0) | 33,3 % (8) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 000 utvalda via disproportionerligt stratifierat slumpurval ur 1 864 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (1 000 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `a8c0b9ce03cc8f46edf81213`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (320 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (37 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 124 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 1 000):** Microsoft 365: 47,1 % (471) · No MX: 16,0 % (160) · Nordic/Managed Webhost: 14,9 % (149) · Other Third-Party MX: 9,9 % (99) · Google Workspace: 8,0 % (80) · Self-Hosted Domain MX: 4,0 % (40) · Cloud Email Security Gateway: 0,1 % (1).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (213 av 907 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (30,8 %, 110 av 357). Jämförelse: *Webbmejl & Exchange* har 40,9 % med hybrid ML-KEM (8,2 % äldre TLS ≤ 1.2), medan övriga 247 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 32,8 % med hybrid ML-KEM (22,3 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Övre Norrland — 2026-12-14.](https://talva.dev/pqc-index/se33-ovre-norrland/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
