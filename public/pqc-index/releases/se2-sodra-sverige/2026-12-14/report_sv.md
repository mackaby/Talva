# Postkvantskydd i Södra Sverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Södra Sverige (`SE2`, `se2-sodra-sverige`)
- **Release ID:** `se2-sodra-sverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:53Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se2-sodra-sverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Södra Sverige. 881 av 1 453 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 58,6 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 863 av 3 241 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **54,1 %** med hybrid ML-KEM / **45,9 %** utan hybrid ML-KEM. Observerat i urvalet: 1 777 med hybrid ML-KEM, 1 286 klassisk TLS 1.3 (40,6 %), 178 äldre TLS ≤ 1.2 (5,3 %) av 3 241 nåbara hemsidor (3 526 i urvalet, 285 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **41,4 %** med hybrid ML-KEM / **58,6 %** utan hybrid ML-KEM. Observerat i urvalet: 572 med hybrid ML-KEM, 617 klassisk TLS 1.3 (44,9 %), 264 äldre TLS ≤ 1.2 (13,7 %) av 1 453 nåbara domänbundna digitala tjänster hos 863 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +12,7 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 3 241 | 54,1 % (1 777) | 40,6 % (1 286) | 5,3 % (178) | 45,9 % (1 464) |
| Digitala tjänster (domänbundna subdomäner) | 1 453 | 41,4 % (572) | 44,9 % (617) | 13,7 % (264) | 58,6 % (881) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,9 % utan hybrid ML-KEM (95% CI: 43,2 % – 48,6 %, ±2.7 pp) / 54,1 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 58,6 % utan hybrid ML-KEM (95% CI: 53,8 % – 63,4 %, ±4.8 pp) / 41,4 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 54,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 116 | 32,8 % (38) | 37,1 % (43) | 30,2 % (35) | 67,2 % (78) |
| Portaler & e-tjänster | 392 | 40,8 % (160) | 38,5 % (151) | 20,7 % (81) | 59,2 % (232) |
| API:er & applikationer | 213 | 49,8 % (106) | 34,7 % (74) | 15,5 % (33) | 50,2 % (107) |
| VPN & fjärråtkomst | 267 | 22,5 % (60) | 47,9 % (128) | 29,6 % (79) | 77,5 % (207) |
| Webbmejl & Exchange | 465 | 44,7 % (208) | 47,5 % (221) | 7,7 % (36) | 55,3 % (257) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 49 | 65,3 % (32) | 24,5 % (12) | 10,2 % (5) | 34,7 % (17) |
| Storbolag / enterprise (Digitala tjänster) | 50 | 48,0 % (24) | 46,0 % (23) | 6,0 % (3) | 52,0 % (26) |
| Små & medelstora företag (SMF) (Hemsidor) | 2 813 | 54,5 % (1 534) | 40,4 % (1 136) | 5,1 % (143) | 45,5 % (1 279) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 1 121 | 41,8 % (469) | 42,4 % (475) | 15,8 % (177) | 58,2 % (652) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 379 | 55,7 % (211) | 36,4 % (138) | 7,9 % (30) | 44,3 % (168) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 282 | 28,0 % (79) | 42,2 % (119) | 29,8 % (84) | 72,0 % (203) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 291 | 55,0 % (160) | 36,4 % (106) | 8,6 % (25) | 45,0 % (131) |
| Offentlig sektor & kommuner (Digitala tjänster) | 241 | 26,1 % (63) | 39,8 % (96) | 34,0 % (82) | 73,9 % (178) |
| Sjukvård & life science (Hemsidor) | 247 | 55,5 % (137) | 41,7 % (103) | 2,8 % (7) | 44,5 % (110) |
| Sjukvård & life science (Digitala tjänster) | 88 | 31,8 % (28) | 61,4 % (54) | 6,8 % (6) | 68,2 % (60) |
| Bank, finans & försäkring (Hemsidor) | 90 | 64,4 % (58) | 32,2 % (29) | 3,3 % (3) | 35,6 % (32) |
| Bank, finans & försäkring (Digitala tjänster) | 34 | 61,8 % (21) | 26,5 % (9) | 11,8 % (4) | 38,2 % (13) |
| Teknik, industri & övriga branscher (Hemsidor) | 2 543 | 54,3 % (1 380) | 40,3 % (1 024) | 5,5 % (139) | 45,7 % (1 163) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 1 051 | 42,2 % (444) | 41,6 % (437) | 16,2 % (170) | 57,8 % (607) |
| Utbildning & forskning (Hemsidor) | 70 | 60,0 % (42) | 34,3 % (24) | 5,7 % (4) | 40,0 % (28) |
| Utbildning & forskning (Digitala tjänster) | 39 | 41,0 % (16) | 53,8 % (21) | 5,1 % (2) | 59,0 % (23) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 3 526 utvalda via disproportionerligt stratifierat slumpurval ur 18 449 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (3 526 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `8b41db2a1bfb0ac898dd9eb4`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (1 311 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (142 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 447 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 3 526):** Microsoft 365: 45,5 % (1 606) · Nordic/Managed Webhost: 18,7 % (658) · No MX: 11,6 % (409) · Other Third-Party MX: 11,3 % (397) · Google Workspace: 7,6 % (268) · Self-Hosted Domain MX: 4,3 % (152) · Cloud Email Security Gateway: 1,0 % (36).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (863 av 3 241 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (32,0 %, 465 av 1 453). Jämförelse: *Webbmejl & Exchange* har 44,7 % med hybrid ML-KEM (7,7 % äldre TLS ≤ 1.2), medan övriga 988 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 36,8 % med hybrid ML-KEM (23,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Södra Sverige — 2026-12-14.](https://talva.dev/pqc-index/se2-sodra-sverige/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
