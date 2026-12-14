# Postkvantskydd i Dalarnas län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Dalarnas län (`SE312`, `se312-dalarnas-lan`)
- **Release ID:** `se312-dalarnas-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:39Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se312-dalarnas-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Dalarnas län. 135 av 207 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 63,1 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 109 av 460 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **58,9 %** med hybrid ML-KEM / **41,1 %** utan hybrid ML-KEM. Observerat i urvalet: 281 med hybrid ML-KEM, 162 klassisk TLS 1.3 (37,8 %), 17 äldre TLS ≤ 1.2 (3,3 %) av 460 nåbara hemsidor (500 i urvalet, 40 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **36,9 %** med hybrid ML-KEM / **63,1 %** utan hybrid ML-KEM. Observerat i urvalet: 72 med hybrid ML-KEM, 81 klassisk TLS 1.3 (39,5 %), 54 äldre TLS ≤ 1.2 (23,6 %) av 207 nåbara domänbundna digitala tjänster hos 109 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +22,0 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 460 | 58,9 % (281) | 37,8 % (162) | 3,3 % (17) | 41,1 % (179) |
| Digitala tjänster (domänbundna subdomäner) | 207 | 36,9 % (72) | 39,5 % (81) | 23,6 % (54) | 63,1 % (135) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 41,1 % utan hybrid ML-KEM (95% CI: 37,5 % – 44,7 %, ±3.6 pp) / 58,9 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 63,1 % utan hybrid ML-KEM (95% CI: 56,9 % – 69,3 %, ±6.2 pp) / 36,9 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 57,7 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 21 | 14,3 % (3) | 38,1 % (8) | 47,6 % (10) | 85,7 % (18) |
| Portaler & e-tjänster | 65 | 30,8 % (20) | 32,3 % (21) | 36,9 % (24) | 69,2 % (45) |
| API:er & applikationer | 24 | 50,0 % (12) | 37,5 % (9) | 12,5 % (3) | 50,0 % (12) |
| VPN & fjärråtkomst | 41 | 12,2 % (5) | 56,1 % (23) | 31,7 % (13) | 87,8 % (36) |
| Webbmejl & Exchange | 56 | 57,1 % (32) | 35,7 % (20) | 7,1 % (4) | 42,9 % (24) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 387 | 59,2 % (229) | 36,7 % (142) | 4,1 % (16) | 40,8 % (158) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 142 | 38,7 % (55) | 43,0 % (61) | 18,3 % (26) | 61,3 % (87) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 69 | 71,0 % (49) | 27,5 % (19) | 1,4 % (1) | 29,0 % (20) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 60 | 25,0 % (15) | 30,0 % (18) | 45,0 % (27) | 75,0 % (45) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 45 | 73,3 % (33) | 24,4 % (11) | 2,2 % (1) | 26,7 % (12) |
| Offentlig sektor & kommuner (Digitala tjänster) | 40 | 17,5 % (7) | 35,0 % (14) | 47,5 % (19) | 82,5 % (33) |
| Sjukvård & life science (Hemsidor) | 36 | 63,9 % (23) | 33,3 % (12) | 2,8 % (1) | 36,1 % (13) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 349 | 59,0 % (206) | 37,0 % (129) | 4,0 % (14) | 41,0 % (143) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 142 | 38,0 % (54) | 43,7 % (62) | 18,3 % (26) | 62,0 % (88) |
| Utbildning & forskning (Hemsidor) | 18 | 66,7 % (12) | 33,3 % (6) | 0,0 % (0) | 33,3 % (6) |
| Utbildning & forskning (Digitala tjänster) | 19 | 42,1 % (8) | 21,1 % (4) | 36,8 % (7) | 57,9 % (11) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 1 129 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `d5345c7efb69346bf99bcd9a`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (177 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (30 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 62 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 51,2 % (256) · Nordic/Managed Webhost: 14,8 % (74) · No MX: 11,8 % (59) · Other Third-Party MX: 10,8 % (54) · Google Workspace: 5,8 % (29) · Self-Hosted Domain MX: 5,2 % (26) · Cloud Email Security Gateway: 0,4 % (2).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (109 av 460 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (31,4 %, 65 av 207). Jämförelse: *Webbmejl & Exchange* har 57,1 % med hybrid ML-KEM (7,1 % äldre TLS ≤ 1.2), medan övriga 151 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 26,5 % med hybrid ML-KEM (33,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Dalarnas län — 2026-12-14.](https://talva.dev/pqc-index/se312-dalarnas-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
