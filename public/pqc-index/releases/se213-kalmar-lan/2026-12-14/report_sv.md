# Postkvantskydd i Kalmar län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Kalmar län (`SE213`, `se213-kalmar-lan`)
- **Release ID:** `se213-kalmar-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:45Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se213-kalmar-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se213-kalmar-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Kalmar län. 105 av 166 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 63,1 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 104 av 447 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **54,4 %** med hybrid ML-KEM / **45,6 %** utan hybrid ML-KEM. Observerat i urvalet: 246 med hybrid ML-KEM, 181 klassisk TLS 1.3 (41,2 %), 20 äldre TLS ≤ 1.2 (4,3 %) av 447 nåbara hemsidor (500 i urvalet, 53 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **36,9 %** med hybrid ML-KEM / **63,1 %** utan hybrid ML-KEM. Observerat i urvalet: 61 med hybrid ML-KEM, 73 klassisk TLS 1.3 (44,7 %), 32 äldre TLS ≤ 1.2 (18,4 %) av 166 nåbara domänbundna digitala tjänster hos 104 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +17,5 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 447 | 54,4 % (246) | 41,2 % (181) | 4,3 % (20) | 45,6 % (201) |
| Digitala tjänster (domänbundna subdomäner) | 166 | 36,9 % (61) | 44,7 % (73) | 18,4 % (32) | 63,1 % (105) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,6 % utan hybrid ML-KEM (95% CI: 42,5 % – 48,7 %, ±3.1 pp) / 54,4 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 63,1 % utan hybrid ML-KEM (95% CI: 56,8 % – 69,4 %, ±6.3 pp) / 36,9 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 59,3 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Portaler & e-tjänster | 49 | 34,7 % (17) | 34,7 % (17) | 30,6 % (15) | 65,3 % (32) |
| VPN & fjärråtkomst | 29 | 27,6 % (8) | 44,8 % (13) | 27,6 % (8) | 72,4 % (21) |
| Webbmejl & Exchange | 72 | 37,5 % (27) | 54,2 % (39) | 8,3 % (6) | 62,5 % (45) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 394 | 54,1 % (213) | 42,1 % (166) | 3,8 % (15) | 45,9 % (181) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 123 | 40,7 % (50) | 44,7 % (55) | 14,6 % (18) | 59,3 % (73) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 48 | 58,3 % (28) | 31,3 % (15) | 10,4 % (5) | 41,7 % (20) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 40 | 22,5 % (9) | 42,5 % (17) | 35,0 % (14) | 77,5 % (31) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 37 | 51,4 % (19) | 35,1 % (13) | 13,5 % (5) | 48,6 % (18) |
| Offentlig sektor & kommuner (Digitala tjänster) | 40 | 22,5 % (9) | 42,5 % (17) | 35,0 % (14) | 77,5 % (31) |
| Sjukvård & life science (Hemsidor) | 31 | 54,8 % (17) | 45,2 % (14) | 0,0 % (0) | 45,2 % (14) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Bank, finans & försäkring (Hemsidor) | 17 | 64,7 % (11) | 35,3 % (6) | 0,0 % (0) | 35,3 % (6) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 351 | 54,1 % (190) | 41,6 % (146) | 4,3 % (15) | 45,9 % (161) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 108 | 42,6 % (46) | 42,6 % (46) | 14,8 % (16) | 57,4 % (62) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 901 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (6 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `91b76fd01b476cd882c1131f`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (145 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (21 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 75 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 39,8 % (199) · Nordic/Managed Webhost: 22,6 % (113) · No MX: 13,8 % (69) · Other Third-Party MX: 10,4 % (52) · Google Workspace: 7,4 % (37) · Self-Hosted Domain MX: 5,4 % (27) · Cloud Email Security Gateway: 0,6 % (3).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (104 av 447 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (43,4 %, 72 av 166). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Kalmar län — 2026-12-14.](https://talva.dev/pqc-index/se213-kalmar-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
