# Postkvantskydd i Småland med öarna (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Småland med öarna (`SE21`, `se21-smaland-med-oarna`)
- **Release ID:** `se21-smaland-med-oarna/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:53Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se21-smaland-med-oarna/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Småland med öarna. 402 av 640 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 63,2 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 390 av 1 542 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **53,7 %** med hybrid ML-KEM / **46,3 %** utan hybrid ML-KEM. Observerat i urvalet: 837 med hybrid ML-KEM, 625 klassisk TLS 1.3 (41,1 %), 80 äldre TLS ≤ 1.2 (5,2 %) av 1 542 nåbara hemsidor (1 681 i urvalet, 139 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **36,8 %** med hybrid ML-KEM / **63,2 %** utan hybrid ML-KEM. Observerat i urvalet: 238 med hybrid ML-KEM, 265 klassisk TLS 1.3 (44,2 %), 137 äldre TLS ≤ 1.2 (19,1 %) av 640 nåbara domänbundna digitala tjänster hos 390 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +16,9 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 542 | 53,7 % (837) | 41,1 % (625) | 5,2 % (80) | 46,3 % (705) |
| Digitala tjänster (domänbundna subdomäner) | 640 | 36,8 % (238) | 44,2 % (265) | 19,1 % (137) | 63,2 % (402) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 46,3 % utan hybrid ML-KEM (95% CI: 44,0 % – 48,6 %, ±2.3 pp) / 53,7 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 63,2 % utan hybrid ML-KEM (95% CI: 59,5 % – 66,9 %, ±3.7 pp) / 36,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 58,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 44 | 25,0 % (11) | 36,4 % (16) | 38,6 % (17) | 75,0 % (33) |
| Portaler & e-tjänster | 163 | 35,6 % (58) | 36,8 % (60) | 27,6 % (45) | 64,4 % (105) |
| API:er & applikationer | 86 | 36,0 % (31) | 43,0 % (37) | 20,9 % (18) | 64,0 % (55) |
| VPN & fjärråtkomst | 122 | 28,7 % (35) | 39,3 % (48) | 32,0 % (39) | 71,3 % (87) |
| Webbmejl & Exchange | 225 | 45,8 % (103) | 46,2 % (104) | 8,0 % (18) | 54,2 % (122) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 15 | 60,0 % (9) | 33,3 % (5) | 6,7 % (1) | 40,0 % (6) |
| Storbolag / enterprise (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Små & medelstora företag (SMF) (Hemsidor) | 1 361 | 54,3 % (739) | 41,3 % (562) | 4,4 % (60) | 45,7 % (622) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 497 | 38,8 % (193) | 42,9 % (213) | 18,3 % (91) | 61,2 % (304) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 166 | 53,6 % (89) | 34,9 % (58) | 11,4 % (19) | 46,4 % (77) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 133 | 27,8 % (37) | 38,3 % (51) | 33,8 % (45) | 72,2 % (96) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 131 | 49,6 % (65) | 35,9 % (47) | 14,5 % (19) | 50,4 % (66) |
| Offentlig sektor & kommuner (Digitala tjänster) | 122 | 28,7 % (35) | 34,4 % (42) | 36,9 % (45) | 71,3 % (87) |
| Sjukvård & life science (Hemsidor) | 106 | 58,5 % (62) | 40,6 % (43) | 0,9 % (1) | 41,5 % (44) |
| Sjukvård & life science (Digitala tjänster) | 32 | 28,1 % (9) | 59,4 % (19) | 12,5 % (4) | 71,9 % (23) |
| Bank, finans & försäkring (Hemsidor) | 40 | 57,5 % (23) | 40,0 % (16) | 2,5 % (1) | 42,5 % (17) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 1 238 | 54,0 % (668) | 41,3 % (511) | 4,8 % (59) | 46,0 % (570) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 469 | 39,9 % (187) | 41,6 % (195) | 18,6 % (87) | 60,1 % (282) |
| Utbildning & forskning (Hemsidor) | 27 | 70,4 % (19) | 29,6 % (8) | 0,0 % (0) | 29,6 % (8) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 681 utvalda via disproportionerligt stratifierat slumpurval ur 3 519 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (1 681 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `0fb4a106709a54fe0edbe672`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (579 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (61 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 202 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 1 681):** Microsoft 365: 44,3 % (744) · Nordic/Managed Webhost: 20,2 % (339) · No MX: 12,7 % (213) · Other Third-Party MX: 11,3 % (190) · Google Workspace: 5,8 % (97) · Self-Hosted Domain MX: 4,9 % (83) · Cloud Email Security Gateway: 0,9 % (15).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (390 av 1 542 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (35,2 %, 225 av 640). Jämförelse: *Webbmejl & Exchange* har 45,8 % med hybrid ML-KEM (8,0 % äldre TLS ≤ 1.2), medan övriga 415 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 32,5 % med hybrid ML-KEM (28,7 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Småland med öarna — 2026-12-14.](https://talva.dev/pqc-index/se21-smaland-med-oarna/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
