# Postkvantskydd i Sydsverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Sydsverige (`SE22`, `se22-sydsverige`)
- **Release ID:** `se22-sydsverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:42Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se22-sydsverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se22-sydsverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Sydsverige. 198 av 335 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 56,8 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 205 av 780 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **54,2 %** med hybrid ML-KEM / **45,8 %** utan hybrid ML-KEM. Observerat i urvalet: 419 med hybrid ML-KEM, 326 klassisk TLS 1.3 (41,5 %), 35 äldre TLS ≤ 1.2 (4,3 %) av 780 nåbara hemsidor (845 i urvalet, 65 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **43,2 %** med hybrid ML-KEM / **56,8 %** utan hybrid ML-KEM. Observerat i urvalet: 137 med hybrid ML-KEM, 152 klassisk TLS 1.3 (46,0 %), 46 äldre TLS ≤ 1.2 (10,8 %) av 335 nåbara domänbundna digitala tjänster hos 205 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +11,0 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 780 | 54,2 % (419) | 41,5 % (326) | 4,3 % (35) | 45,8 % (361) |
| Digitala tjänster (domänbundna subdomäner) | 335 | 43,2 % (137) | 46,0 % (152) | 10,8 % (46) | 56,8 % (198) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,8 % utan hybrid ML-KEM (95% CI: 41,1 % – 50,5 %, ±4.7 pp) / 54,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 56,8 % utan hybrid ML-KEM (95% CI: 47,0 % – 66,6 %, ±9.8 pp) / 43,2 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 55,9 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 26 | 53,8 % (14) | 30,8 % (8) | 15,4 % (4) | 46,2 % (12) |
| Portaler & e-tjänster | 87 | 48,3 % (42) | 35,6 % (31) | 16,1 % (14) | 51,7 % (45) |
| API:er & applikationer | 44 | 61,4 % (27) | 27,3 % (12) | 11,4 % (5) | 38,6 % (17) |
| VPN & fjärråtkomst | 56 | 21,4 % (12) | 57,1 % (32) | 21,4 % (12) | 78,6 % (44) |
| Webbmejl & Exchange | 122 | 34,4 % (42) | 56,6 % (69) | 9,0 % (11) | 65,6 % (80) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 15 | 66,7 % (10) | 20,0 % (3) | 13,3 % (2) | 33,3 % (5) |
| Storbolag / enterprise (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Små & medelstora företag (SMF) (Hemsidor) | 673 | 52,6 % (354) | 43,1 % (290) | 4,3 % (29) | 47,4 % (319) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 273 | 40,7 % (111) | 45,4 % (124) | 13,9 % (38) | 59,3 % (162) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 92 | 59,8 % (55) | 35,9 % (33) | 4,3 % (4) | 40,2 % (37) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 53 | 41,5 % (22) | 43,4 % (23) | 15,1 % (8) | 58,5 % (31) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 67 | 61,2 % (41) | 35,8 % (24) | 3,0 % (2) | 38,8 % (26) |
| Offentlig sektor & kommuner (Digitala tjänster) | 37 | 29,7 % (11) | 48,6 % (18) | 21,6 % (8) | 70,3 % (26) |
| Sjukvård & life science (Hemsidor) | 76 | 57,9 % (44) | 40,8 % (31) | 1,3 % (1) | 42,1 % (32) |
| Sjukvård & life science (Digitala tjänster) | 28 | 32,1 % (9) | 67,9 % (19) | 0,0 % (0) | 67,9 % (19) |
| Bank, finans & försäkring (Hemsidor) | 21 | 57,1 % (12) | 38,1 % (8) | 4,8 % (1) | 42,9 % (9) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 594 | 52,0 % (309) | 43,1 % (256) | 4,9 % (29) | 48,0 % (285) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 243 | 39,9 % (97) | 44,4 % (108) | 15,6 % (38) | 60,1 % (146) |
| Utbildning & forskning (Hemsidor) | 22 | 59,1 % (13) | 31,8 % (7) | 9,1 % (2) | 40,9 % (9) |
| Utbildning & forskning (Digitala tjänster) | 16 | 68,8 % (11) | 31,3 % (5) | 0,0 % (0) | 31,3 % (5) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 845 utvalda via disproportionerligt stratifierat slumpurval ur 6 591 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (845 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (2 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `07bc4e4023b0e78a3223ca06`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (302 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (33 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 92 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 845):** Microsoft 365: 40,2 % (340) · Nordic/Managed Webhost: 18,8 % (159) · Other Third-Party MX: 13,8 % (117) · Google Workspace: 10,8 % (91) · No MX: 10,1 % (85) · Self-Hosted Domain MX: 5,1 % (43) · Cloud Email Security Gateway: 1,2 % (10).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (205 av 780 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (36,4 %, 122 av 335). Jämförelse: *Webbmejl & Exchange* har 34,4 % med hybrid ML-KEM (9,0 % äldre TLS ≤ 1.2), medan övriga 213 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 44,6 % med hybrid ML-KEM (16,4 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Sydsverige — 2026-12-14.](https://talva.dev/pqc-index/se22-sydsverige/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
