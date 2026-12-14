# Postkvantskydd i Västernorrlands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Västernorrlands län (`SE321`, `se321-vasternorrlands-lan`)
- **Release ID:** `se321-vasternorrlands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:51Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se321-vasternorrlands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se321-vasternorrlands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Västernorrlands län. 142 av 216 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 65,1 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 112 av 448 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **58,7 %** med hybrid ML-KEM / **41,3 %** utan hybrid ML-KEM. Observerat i urvalet: 263 med hybrid ML-KEM, 162 klassisk TLS 1.3 (36,2 %), 23 äldre TLS ≤ 1.2 (5,1 %) av 448 nåbara hemsidor (500 i urvalet, 52 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **34,9 %** med hybrid ML-KEM / **65,1 %** utan hybrid ML-KEM. Observerat i urvalet: 74 med hybrid ML-KEM, 103 klassisk TLS 1.3 (48,0 %), 39 äldre TLS ≤ 1.2 (17,0 %) av 216 nåbara domänbundna digitala tjänster hos 112 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +23,8 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 448 | 58,7 % (263) | 36,2 % (162) | 5,1 % (23) | 41,3 % (185) |
| Digitala tjänster (domänbundna subdomäner) | 216 | 34,9 % (74) | 48,0 % (103) | 17,0 % (39) | 65,1 % (142) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 41,3 % utan hybrid ML-KEM (95% CI: 38,2 % – 44,4 %, ±3.1 pp) / 58,7 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 65,1 % utan hybrid ML-KEM (95% CI: 59,3 % – 70,9 %, ±5.8 pp) / 34,9 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 61,8 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 19 | 26,3 % (5) | 52,6 % (10) | 21,1 % (4) | 73,7 % (14) |
| Portaler & e-tjänster | 54 | 33,3 % (18) | 44,4 % (24) | 22,2 % (12) | 66,7 % (36) |
| API:er & applikationer | 31 | 45,2 % (14) | 35,5 % (11) | 19,4 % (6) | 54,8 % (17) |
| VPN & fjärråtkomst | 26 | 19,2 % (5) | 65,4 % (17) | 15,4 % (4) | 80,8 % (21) |
| Webbmejl & Exchange | 86 | 37,2 % (32) | 47,7 % (41) | 15,1 % (13) | 62,8 % (54) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 397 | 58,7 % (233) | 36,0 % (143) | 5,3 % (21) | 41,3 % (164) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 169 | 36,7 % (62) | 48,5 % (82) | 14,8 % (25) | 63,3 % (107) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 50 | 58,0 % (29) | 38,0 % (19) | 4,0 % (2) | 42,0 % (21) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 41 | 24,4 % (10) | 46,3 % (19) | 29,3 % (12) | 75,6 % (31) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 35 | 57,1 % (20) | 37,1 % (13) | 5,7 % (2) | 42,9 % (15) |
| Offentlig sektor & kommuner (Digitala tjänster) | 32 | 15,6 % (5) | 50,0 % (16) | 34,4 % (11) | 84,4 % (27) |
| Sjukvård & life science (Hemsidor) | 39 | 64,1 % (25) | 30,8 % (12) | 5,1 % (2) | 35,9 % (14) |
| Sjukvård & life science (Digitala tjänster) | 17 | 47,1 % (8) | 23,5 % (4) | 29,4 % (5) | 52,9 % (9) |
| Teknik, industri & övriga branscher (Hemsidor) | 350 | 59,1 % (207) | 35,7 % (125) | 5,1 % (18) | 40,9 % (143) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 150 | 37,3 % (56) | 50,0 % (75) | 12,7 % (19) | 62,7 % (94) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 892 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `ba9ebfd320cbcc6cda56e6b0`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (201 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (15 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 52 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 35,4 % (177) · Nordic/Managed Webhost: 23,2 % (116) · Other Third-Party MX: 15,6 % (78) · No MX: 13,6 % (68) · Self-Hosted Domain MX: 6,0 % (30) · Google Workspace: 5,8 % (29) · Cloud Email Security Gateway: 0,4 % (2).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (112 av 448 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (39,8 %, 86 av 216). Jämförelse: *Webbmejl & Exchange* har 37,2 % med hybrid ML-KEM (15,1 % äldre TLS ≤ 1.2), medan övriga 130 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 32,3 % med hybrid ML-KEM (20,0 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Västernorrlands län — 2026-12-14.](https://talva.dev/pqc-index/se321-vasternorrlands-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
