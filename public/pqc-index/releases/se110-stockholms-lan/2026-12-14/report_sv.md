# Postkvantskydd i Stockholms län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Stockholms län (`SE110`, `se110-stockholms-lan`)
- **Release ID:** `se110-stockholms-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:42Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se110-stockholms-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Stockholms län. 120 av 250 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 48,9 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 133 av 468 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **63,1 %** med hybrid ML-KEM / **36,9 %** utan hybrid ML-KEM. Observerat i urvalet: 302 med hybrid ML-KEM, 143 klassisk TLS 1.3 (32,6 %), 23 äldre TLS ≤ 1.2 (4,3 %) av 468 nåbara hemsidor (500 i urvalet, 32 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **51,1 %** med hybrid ML-KEM / **48,9 %** utan hybrid ML-KEM. Observerat i urvalet: 130 med hybrid ML-KEM, 82 klassisk TLS 1.3 (33,7 %), 38 äldre TLS ≤ 1.2 (15,1 %) av 250 nåbara domänbundna digitala tjänster hos 133 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +12,0 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 468 | 63,1 % (302) | 32,6 % (143) | 4,3 % (23) | 36,9 % (166) |
| Digitala tjänster (domänbundna subdomäner) | 250 | 51,1 % (130) | 33,7 % (82) | 15,1 % (38) | 48,9 % (120) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 36,9 % utan hybrid ML-KEM (95% CI: 32,4 % – 41,4 %, ±4.5 pp) / 63,1 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 48,9 % utan hybrid ML-KEM (95% CI: 40,2 % – 57,6 %, ±8.7 pp) / 51,1 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 45,2 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 22 | 50,0 % (11) | 22,7 % (5) | 27,3 % (6) | 50,0 % (11) |
| Portaler & e-tjänster | 73 | 64,4 % (47) | 19,2 % (14) | 16,4 % (12) | 35,6 % (26) |
| API:er & applikationer | 68 | 55,9 % (38) | 27,9 % (19) | 16,2 % (11) | 44,1 % (30) |
| VPN & fjärråtkomst | 31 | 25,8 % (8) | 48,4 % (15) | 25,8 % (8) | 74,2 % (23) |
| Webbmejl & Exchange | 56 | 46,4 % (26) | 51,8 % (29) | 1,8 % (1) | 53,6 % (30) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 18 | 77,8 % (14) | 11,1 % (2) | 11,1 % (2) | 22,2 % (4) |
| Storbolag / enterprise (Digitala tjänster) | 24 | 50,0 % (12) | 20,8 % (5) | 29,2 % (7) | 50,0 % (12) |
| Små & medelstora företag (SMF) (Hemsidor) | 397 | 64,7 % (257) | 31,2 % (124) | 4,0 % (16) | 35,3 % (140) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 197 | 55,3 % (109) | 33,5 % (66) | 11,2 % (22) | 44,7 % (88) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 53 | 58,5 % (31) | 32,1 % (17) | 9,4 % (5) | 41,5 % (22) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 29 | 31,0 % (9) | 37,9 % (11) | 31,0 % (9) | 69,0 % (20) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 33 | 60,6 % (20) | 33,3 % (11) | 6,1 % (2) | 39,4 % (13) |
| Offentlig sektor & kommuner (Digitala tjänster) | 26 | 34,6 % (9) | 30,8 % (8) | 34,6 % (9) | 65,4 % (17) |
| Sjukvård & life science (Hemsidor) | 44 | 68,2 % (30) | 29,5 % (13) | 2,3 % (1) | 31,8 % (14) |
| Sjukvård & life science (Digitala tjänster) | 21 | 52,4 % (11) | 19,0 % (4) | 28,6 % (6) | 47,6 % (10) |
| Bank, finans & försäkring (Hemsidor) | 21 | 42,9 % (9) | 42,9 % (9) | 14,3 % (3) | 57,1 % (12) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 353 | 66,3 % (234) | 29,7 % (105) | 4,0 % (14) | 33,7 % (119) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 187 | 54,5 % (102) | 34,2 % (64) | 11,2 % (21) | 45,5 % (85) |
| Utbildning & forskning (Hemsidor) | 17 | 52,9 % (9) | 29,4 % (5) | 17,6 % (3) | 47,1 % (8) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 13 797 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (2 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `abbb64c2ffa7468d6b4f0593`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (221 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (29 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 54 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 44,0 % (220) · Google Workspace: 17,8 % (89) · Nordic/Managed Webhost: 15,0 % (75) · No MX: 9,8 % (49) · Other Third-Party MX: 7,4 % (37) · Self-Hosted Domain MX: 4,4 % (22) · Cloud Email Security Gateway: 1,6 % (8).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (133 av 468 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (29,2 %, 73 av 250). Jämförelse: *Webbmejl & Exchange* har 46,4 % med hybrid ML-KEM (1,8 % äldre TLS ≤ 1.2), medan övriga 194 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 53,6 % med hybrid ML-KEM (19,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Stockholms län — 2026-12-14.](https://talva.dev/pqc-index/se110-stockholms-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
