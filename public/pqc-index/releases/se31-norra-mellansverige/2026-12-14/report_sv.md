# Postkvantskydd i Norra Mellansverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Norra Mellansverige (`SE31`, `se31-norra-mellansverige`)
- **Release ID:** `se31-norra-mellansverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:41Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se31-norra-mellansverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Norra Mellansverige. 340 av 540 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 60,6 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 310 av 1 369 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **56,2 %** med hybrid ML-KEM / **43,8 %** utan hybrid ML-KEM. Observerat i urvalet: 778 med hybrid ML-KEM, 540 klassisk TLS 1.3 (40,3 %), 51 äldre TLS ≤ 1.2 (3,5 %) av 1 369 nåbara hemsidor (1 500 i urvalet, 131 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **39,4 %** med hybrid ML-KEM / **60,6 %** utan hybrid ML-KEM. Observerat i urvalet: 200 med hybrid ML-KEM, 222 klassisk TLS 1.3 (40,8 %), 118 äldre TLS ≤ 1.2 (19,9 %) av 540 nåbara domänbundna digitala tjänster hos 310 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +16,8 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 1 369 | 56,2 % (778) | 40,3 % (540) | 3,5 % (51) | 43,8 % (591) |
| Digitala tjänster (domänbundna subdomäner) | 540 | 39,4 % (200) | 40,8 % (222) | 19,9 % (118) | 60,6 % (340) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 43,8 % utan hybrid ML-KEM (95% CI: 41,8 % – 45,8 %, ±2.0 pp) / 56,2 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 60,6 % utan hybrid ML-KEM (95% CI: 56,8 % – 64,4 %, ±3.8 pp) / 39,4 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 55,1 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 54 | 25,9 % (14) | 40,7 % (22) | 33,3 % (18) | 74,1 % (40) |
| Portaler & e-tjänster | 148 | 33,8 % (50) | 35,1 % (52) | 31,1 % (46) | 66,2 % (98) |
| API:er & applikationer | 58 | 46,6 % (27) | 41,4 % (24) | 12,1 % (7) | 53,4 % (31) |
| VPN & fjärråtkomst | 105 | 20,0 % (21) | 49,5 % (52) | 30,5 % (32) | 80,0 % (84) |
| Webbmejl & Exchange | 175 | 50,3 % (88) | 41,1 % (72) | 8,6 % (15) | 49,7 % (87) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 1 186 | 55,3 % (656) | 40,7 % (483) | 4,0 % (47) | 44,7 % (530) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 392 | 42,3 % (166) | 43,1 % (169) | 14,5 % (57) | 57,7 % (226) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 173 | 65,9 % (114) | 31,8 % (55) | 2,3 % (4) | 34,1 % (59) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 132 | 22,7 % (30) | 34,8 % (46) | 42,4 % (56) | 77,3 % (102) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 126 | 66,7 % (84) | 31,0 % (39) | 2,4 % (3) | 33,3 % (42) |
| Offentlig sektor & kommuner (Digitala tjänster) | 103 | 16,5 % (17) | 37,9 % (39) | 45,6 % (47) | 83,5 % (86) |
| Sjukvård & life science (Hemsidor) | 112 | 59,8 % (67) | 36,6 % (41) | 3,6 % (4) | 40,2 % (45) |
| Sjukvård & life science (Digitala tjänster) | 23 | 60,9 % (14) | 34,8 % (8) | 4,3 % (1) | 39,1 % (9) |
| Bank, finans & försäkring (Hemsidor) | 35 | 57,1 % (20) | 37,1 % (13) | 5,7 % (2) | 42,9 % (15) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 1 063 | 55,3 % (588) | 40,8 % (434) | 3,9 % (41) | 44,7 % (475) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 385 | 41,3 % (159) | 43,1 % (166) | 15,6 % (60) | 58,7 % (226) |
| Utbildning & forskning (Hemsidor) | 33 | 57,6 % (19) | 39,4 % (13) | 3,0 % (1) | 42,4 % (14) |
| Utbildning & forskning (Digitala tjänster) | 24 | 37,5 % (9) | 29,2 % (7) | 33,3 % (8) | 62,5 % (15) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 1 500 utvalda via disproportionerligt stratifierat slumpurval ur 3 115 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (1 500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (2 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `4d1a9d4c609841396a49ff2a`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (470 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (70 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 177 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 1 500):** Microsoft 365: 45,9 % (689) · Nordic/Managed Webhost: 19,2 % (288) · No MX: 13,0 % (195) · Other Third-Party MX: 10,9 % (163) · Google Workspace: 6,1 % (91) · Self-Hosted Domain MX: 4,6 % (69) · Cloud Email Security Gateway: 0,3 % (5).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (310 av 1 369 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (32,4 %, 175 av 540). Jämförelse: *Webbmejl & Exchange* har 50,3 % med hybrid ML-KEM (8,6 % äldre TLS ≤ 1.2), medan övriga 365 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 30,7 % med hybrid ML-KEM (28,2 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Norra Mellansverige — 2026-12-14.](https://talva.dev/pqc-index/se31-norra-mellansverige/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
