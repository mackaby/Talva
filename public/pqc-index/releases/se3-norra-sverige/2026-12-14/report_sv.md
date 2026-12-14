# Postkvantskydd i Norra Sverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Norra Sverige (`SE3`, `se3-norra-sverige`)
- **Release ID:** `se3-norra-sverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:58Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se3-norra-sverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se3-norra-sverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Norra Sverige. 783 av 1 218 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 62,9 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 699 av 3 057 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **57,4 %** med hybrid ML-KEM / **42,6 %** utan hybrid ML-KEM. Observerat i urvalet: 1 764 med hybrid ML-KEM, 1 166 klassisk TLS 1.3 (38,6 %), 127 äldre TLS ≤ 1.2 (3,9 %) av 3 057 nåbara hemsidor (3 356 i urvalet, 299 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **37,1 %** med hybrid ML-KEM / **62,9 %** utan hybrid ML-KEM. Observerat i urvalet: 435 med hybrid ML-KEM, 542 klassisk TLS 1.3 (44,3 %), 241 äldre TLS ≤ 1.2 (18,6 %) av 1 218 nåbara domänbundna digitala tjänster hos 699 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +20,3 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 3 057 | 57,4 % (1 764) | 38,6 % (1 166) | 3,9 % (127) | 42,6 % (1 293) |
| Digitala tjänster (domänbundna subdomäner) | 1 218 | 37,1 % (435) | 44,3 % (542) | 18,6 % (241) | 62,9 % (783) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 42,6 % utan hybrid ML-KEM (95% CI: 41,3 % – 43,9 %, ±1.3 pp) / 57,4 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 62,9 % utan hybrid ML-KEM (95% CI: 60,4 % – 65,4 %, ±2.5 pp) / 37,1 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 57,7 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 115 | 26,1 % (30) | 46,1 % (53) | 27,8 % (32) | 73,9 % (85) |
| Portaler & e-tjänster | 336 | 35,4 % (119) | 39,6 % (133) | 25,0 % (84) | 64,6 % (217) |
| API:er & applikationer | 139 | 42,4 % (59) | 39,6 % (55) | 18,0 % (25) | 57,6 % (80) |
| VPN & fjärråtkomst | 220 | 22,7 % (50) | 50,9 % (112) | 26,4 % (58) | 77,3 % (170) |
| Webbmejl & Exchange | 408 | 43,4 % (177) | 46,3 % (189) | 10,3 % (42) | 56,6 % (231) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 19 | 73,7 % (14) | 21,1 % (4) | 5,3 % (1) | 26,3 % (5) |
| Storbolag / enterprise (Digitala tjänster) | 30 | 36,7 % (11) | 36,7 % (11) | 26,7 % (8) | 63,3 % (19) |
| Små & medelstora företag (SMF) (Hemsidor) | 2 672 | 57,0 % (1 523) | 38,7 % (1 034) | 4,3 % (115) | 43,0 % (1 149) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 902 | 39,1 % (353) | 45,3 % (409) | 15,5 % (140) | 60,9 % (549) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 366 | 62,0 % (227) | 35,0 % (128) | 3,0 % (11) | 38,0 % (139) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 286 | 24,8 % (71) | 42,7 % (122) | 32,5 % (93) | 75,2 % (215) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 273 | 61,2 % (167) | 35,2 % (96) | 3,7 % (10) | 38,8 % (106) |
| Offentlig sektor & kommuner (Digitala tjänster) | 238 | 21,4 % (51) | 44,1 % (105) | 34,5 % (82) | 78,6 % (187) |
| Sjukvård & life science (Hemsidor) | 250 | 58,8 % (147) | 36,4 % (91) | 4,8 % (12) | 41,2 % (103) |
| Sjukvård & life science (Digitala tjänster) | 60 | 53,3 % (32) | 30,0 % (18) | 16,7 % (10) | 46,7 % (28) |
| Bank, finans & försäkring (Hemsidor) | 85 | 54,1 % (46) | 41,2 % (35) | 4,7 % (4) | 45,9 % (39) |
| Bank, finans & försäkring (Digitala tjänster) | 25 | 28,0 % (7) | 40,0 % (10) | 32,0 % (8) | 72,0 % (18) |
| Teknik, industri & övriga branscher (Hemsidor) | 2 377 | 57,3 % (1 361) | 38,5 % (916) | 4,2 % (100) | 42,7 % (1 016) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 853 | 38,7 % (330) | 46,0 % (392) | 15,4 % (131) | 61,3 % (523) |
| Utbildning & forskning (Hemsidor) | 72 | 59,7 % (43) | 38,9 % (28) | 1,4 % (1) | 40,3 % (29) |
| Utbildning & forskning (Digitala tjänster) | 42 | 35,7 % (15) | 40,5 % (17) | 23,8 % (10) | 64,3 % (27) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 3 356 utvalda via disproportionerligt stratifierat slumpurval ur 6 383 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (3 356 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `b383a13636dde6d4371fee14`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (1 085 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (133 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 391 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 3 356):** Microsoft 365: 43,9 % (1 473) · Nordic/Managed Webhost: 18,7 % (628) · No MX: 13,9 % (466) · Other Third-Party MX: 11,7 % (394) · Google Workspace: 6,8 % (227) · Self-Hosted Domain MX: 4,7 % (159) · Cloud Email Security Gateway: 0,3 % (9).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (699 av 3 057 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (33,5 %, 408 av 1 218). Jämförelse: *Webbmejl & Exchange* har 43,4 % med hybrid ML-KEM (10,3 % äldre TLS ≤ 1.2), medan övriga 810 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 31,9 % med hybrid ML-KEM (24,6 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Norra Sverige — 2026-12-14.](https://talva.dev/pqc-index/se3-norra-sverige/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
