# Postkvantskydd i Värmlands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Värmlands län (`SE311`, `se311-varmlands-lan`)
- **Release ID:** `se311-varmlands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:41Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se311-varmlands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se311-varmlands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Värmlands län. 129 av 186 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 67,5 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 113 av 454 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **51,4 %** med hybrid ML-KEM / **48,6 %** utan hybrid ML-KEM. Observerat i urvalet: 234 med hybrid ML-KEM, 204 klassisk TLS 1.3 (45,1 %), 16 äldre TLS ≤ 1.2 (3,5 %) av 454 nåbara hemsidor (500 i urvalet, 46 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **32,5 %** med hybrid ML-KEM / **67,5 %** utan hybrid ML-KEM. Observerat i urvalet: 57 med hybrid ML-KEM, 87 klassisk TLS 1.3 (47,2 %), 42 äldre TLS ≤ 1.2 (20,3 %) av 186 nåbara domänbundna digitala tjänster hos 113 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +18,9 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 454 | 51,4 % (234) | 45,1 % (204) | 3,5 % (16) | 48,6 % (220) |
| Digitala tjänster (domänbundna subdomäner) | 186 | 32,5 % (57) | 47,2 % (87) | 20,3 % (42) | 67,5 % (129) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 48,6 % utan hybrid ML-KEM (95% CI: 45,3 % – 51,9 %, ±3.3 pp) / 51,4 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 67,5 % utan hybrid ML-KEM (95% CI: 61,8 % – 73,2 %, ±5.7 pp) / 32,5 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 60,1 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 19 | 21,1 % (4) | 47,4 % (9) | 31,6 % (6) | 78,9 % (15) |
| Portaler & e-tjänster | 53 | 32,1 % (17) | 35,8 % (19) | 32,1 % (17) | 67,9 % (36) |
| API:er & applikationer | 17 | 41,2 % (7) | 41,2 % (7) | 17,6 % (3) | 58,8 % (10) |
| VPN & fjärråtkomst | 41 | 22,0 % (9) | 51,2 % (21) | 26,8 % (11) | 78,0 % (32) |
| Webbmejl & Exchange | 56 | 35,7 % (20) | 55,4 % (31) | 8,9 % (5) | 64,3 % (36) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 406 | 49,8 % (202) | 46,3 % (188) | 3,9 % (16) | 50,2 % (204) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 138 | 36,2 % (50) | 50,0 % (69) | 13,8 % (19) | 63,8 % (88) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 46 | 65,2 % (30) | 34,8 % (16) | 0,0 % (0) | 34,8 % (16) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 42 | 14,3 % (6) | 40,5 % (17) | 45,2 % (19) | 85,7 % (36) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 35 | 65,7 % (23) | 34,3 % (12) | 0,0 % (0) | 34,3 % (12) |
| Offentlig sektor & kommuner (Digitala tjänster) | 39 | 15,4 % (6) | 38,5 % (15) | 46,2 % (18) | 84,6 % (33) |
| Sjukvård & life science (Hemsidor) | 35 | 54,3 % (19) | 42,9 % (15) | 2,9 % (1) | 45,7 % (16) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Bank, finans & försäkring (Hemsidor) | 16 | 62,5 % (10) | 37,5 % (6) | 0,0 % (0) | 37,5 % (6) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 360 | 49,4 % (178) | 46,4 % (167) | 4,2 % (15) | 50,6 % (182) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 130 | 35,4 % (46) | 47,7 % (62) | 16,9 % (22) | 64,6 % (84) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 988 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `af513447cc579bc928f8ef1a`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (161 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (25 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 51 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 42,0 % (210) · Nordic/Managed Webhost: 21,0 % (105) · No MX: 13,8 % (69) · Other Third-Party MX: 13,6 % (68) · Google Workspace: 5,8 % (29) · Self-Hosted Domain MX: 3,4 % (17) · Cloud Email Security Gateway: 0,4 % (2).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (113 av 454 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (30,1 %, 56 av 186). Jämförelse: *Webbmejl & Exchange* har 35,7 % med hybrid ML-KEM (8,9 % äldre TLS ≤ 1.2), medan övriga 130 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 28,5 % med hybrid ML-KEM (28,5 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Värmlands län — 2026-12-14.](https://talva.dev/pqc-index/se311-varmlands-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
