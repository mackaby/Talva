# Postkvantskydd i Östergötlands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Östergötlands län (`SE123`, `se123-ostergotlands-lan`)
- **Release ID:** `se123-ostergotlands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:25Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se123-ostergotlands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se123-ostergotlands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Östergötlands län. 154 av 251 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 56,2 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 129 av 475 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **52,7 %** med hybrid ML-KEM / **47,3 %** utan hybrid ML-KEM. Observerat i urvalet: 257 med hybrid ML-KEM, 194 klassisk TLS 1.3 (41,9 %), 24 äldre TLS ≤ 1.2 (5,4 %) av 475 nåbara hemsidor (500 i urvalet, 25 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **43,8 %** med hybrid ML-KEM / **56,2 %** utan hybrid ML-KEM. Observerat i urvalet: 97 med hybrid ML-KEM, 98 klassisk TLS 1.3 (40,4 %), 56 äldre TLS ≤ 1.2 (15,8 %) av 251 nåbara domänbundna digitala tjänster hos 129 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +8,9 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 475 | 52,7 % (257) | 41,9 % (194) | 5,4 % (24) | 47,3 % (218) |
| Digitala tjänster (domänbundna subdomäner) | 251 | 43,8 % (97) | 40,4 % (98) | 15,8 % (56) | 56,2 % (154) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 47,3 % utan hybrid ML-KEM (95% CI: 42,4 % – 52,2 %, ±4.9 pp) / 52,7 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 56,2 % utan hybrid ML-KEM (95% CI: 47,3 % – 65,1 %, ±8.9 pp) / 43,8 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 52,5 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 29 | 41,4 % (12) | 27,6 % (8) | 31,0 % (9) | 58,6 % (17) |
| Portaler & e-tjänster | 66 | 36,4 % (24) | 37,9 % (25) | 25,8 % (17) | 63,6 % (42) |
| API:er & applikationer | 48 | 56,3 % (27) | 31,3 % (15) | 12,5 % (6) | 43,8 % (21) |
| VPN & fjärråtkomst | 49 | 18,4 % (9) | 46,9 % (23) | 34,7 % (17) | 81,6 % (40) |
| Webbmejl & Exchange | 59 | 42,4 % (25) | 45,8 % (27) | 11,9 % (7) | 57,6 % (34) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 403 | 54,1 % (218) | 40,7 % (164) | 5,2 % (21) | 45,9 % (185) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 174 | 44,8 % (78) | 40,8 % (71) | 14,4 % (25) | 55,2 % (96) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 62 | 51,6 % (32) | 43,5 % (27) | 4,8 % (3) | 48,4 % (30) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 53 | 22,6 % (12) | 34,0 % (18) | 43,4 % (23) | 77,4 % (41) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 44 | 43,2 % (19) | 50,0 % (22) | 6,8 % (3) | 56,8 % (25) |
| Offentlig sektor & kommuner (Digitala tjänster) | 46 | 15,2 % (7) | 34,8 % (16) | 50,0 % (23) | 84,8 % (39) |
| Sjukvård & life science (Hemsidor) | 38 | 68,4 % (26) | 31,6 % (12) | 0,0 % (0) | 31,6 % (12) |
| Sjukvård & life science (Digitala tjänster) | 18 | 38,9 % (7) | 22,2 % (4) | 38,9 % (7) | 61,1 % (11) |
| Teknik, industri & övriga branscher (Hemsidor) | 368 | 52,7 % (194) | 41,6 % (153) | 5,7 % (21) | 47,3 % (174) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 177 | 42,9 % (76) | 42,9 % (76) | 14,1 % (25) | 57,1 % (101) |
| Utbildning & forskning (Hemsidor) | 15 | 66,7 % (10) | 33,3 % (5) | 0,0 % (0) | 33,3 % (5) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 1 728 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `97e0deffe6baf2909b27f44d`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (229 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (22 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 55 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 53,4 % (267) · Nordic/Managed Webhost: 12,2 % (61) · No MX: 9,4 % (47) · Google Workspace: 9,4 % (47) · Other Third-Party MX: 8,4 % (42) · Self-Hosted Domain MX: 5,0 % (25) · Cloud Email Security Gateway: 2,2 % (11).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (129 av 475 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (26,3 %, 66 av 251). Jämförelse: *Webbmejl & Exchange* har 42,4 % med hybrid ML-KEM (11,9 % äldre TLS ≤ 1.2), medan övriga 192 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 37,5 % med hybrid ML-KEM (25,5 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Östergötlands län — 2026-12-14.](https://talva.dev/pqc-index/se123-ostergotlands-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
