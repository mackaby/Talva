# Postkvantskydd i Västra Götalands län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Västra Götalands län (`SE232`, `se232-vastra-gotalands-lan`)
- **Release ID:** `se232-vastra-gotalands-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:46Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se232-vastra-gotalands-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Västra Götalands län. 160 av 267 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 59,5 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 142 av 465 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **54,1 %** med hybrid ML-KEM / **45,9 %** utan hybrid ML-KEM. Observerat i urvalet: 270 med hybrid ML-KEM, 167 klassisk TLS 1.3 (40,0 %), 28 äldre TLS ≤ 1.2 (5,9 %) av 465 nåbara hemsidor (500 i urvalet, 35 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **40,5 %** med hybrid ML-KEM / **59,5 %** utan hybrid ML-KEM. Observerat i urvalet: 107 med hybrid ML-KEM, 111 klassisk TLS 1.3 (45,5 %), 49 äldre TLS ≤ 1.2 (13,9 %) av 267 nåbara domänbundna digitala tjänster hos 142 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +13,6 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 465 | 54,1 % (270) | 40,0 % (167) | 5,9 % (28) | 45,9 % (195) |
| Digitala tjänster (domänbundna subdomäner) | 267 | 40,5 % (107) | 45,5 % (111) | 13,9 % (49) | 59,5 % (160) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 45,9 % utan hybrid ML-KEM (95% CI: 40,4 % – 51,4 %, ±5.5 pp) / 54,1 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 59,5 % utan hybrid ML-KEM (95% CI: 51,4 % – 67,6 %, ±8.1 pp) / 40,5 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 51,4 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 32 | 28,1 % (9) | 40,6 % (13) | 31,3 % (10) | 71,9 % (23) |
| Portaler & e-tjänster | 86 | 45,3 % (39) | 38,4 % (33) | 16,3 % (14) | 54,7 % (47) |
| API:er & applikationer | 54 | 63,0 % (34) | 25,9 % (14) | 11,1 % (6) | 37,0 % (20) |
| VPN & fjärråtkomst | 47 | 17,0 % (8) | 51,1 % (24) | 31,9 % (15) | 83,0 % (39) |
| Webbmejl & Exchange | 48 | 35,4 % (17) | 56,3 % (27) | 8,3 % (4) | 64,6 % (31) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 379 | 57,0 % (216) | 36,1 % (137) | 6,9 % (26) | 43,0 % (163) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 177 | 48,0 % (85) | 36,7 % (65) | 15,3 % (27) | 52,0 % (92) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 74 | 59,5 % (44) | 37,8 % (28) | 2,7 % (2) | 40,5 % (30) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 62 | 17,7 % (11) | 48,4 % (30) | 33,9 % (21) | 82,3 % (51) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 54 | 63,0 % (34) | 37,0 % (20) | 0,0 % (0) | 37,0 % (20) |
| Offentlig sektor & kommuner (Digitala tjänster) | 54 | 16,7 % (9) | 44,4 % (24) | 38,9 % (21) | 83,3 % (45) |
| Sjukvård & life science (Hemsidor) | 31 | 54,8 % (17) | 38,7 % (12) | 6,5 % (2) | 45,2 % (14) |
| Sjukvård & life science (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Bank, finans & försäkring (Hemsidor) | 18 | 72,2 % (13) | 27,8 % (5) | 0,0 % (0) | 27,8 % (5) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 347 | 57,3 % (199) | 35,7 % (124) | 6,9 % (24) | 42,7 % (148) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 178 | 46,1 % (82) | 39,9 % (71) | 14,0 % (25) | 53,9 % (96) |
| Utbildning & forskning (Hemsidor) | 15 | 46,7 % (7) | 40,0 % (6) | 13,3 % (2) | 53,3 % (8) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 6 978 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (4 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `f27f735ad272d1b76277d811`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (245 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (22 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 88 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 55,6 % (278) · Nordic/Managed Webhost: 12,4 % (62) · No MX: 11,4 % (57) · Google Workspace: 9,2 % (46) · Other Third-Party MX: 7,6 % (38) · Self-Hosted Domain MX: 2,2 % (11) · Cloud Email Security Gateway: 1,6 % (8).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (142 av 465 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Portaler & e-tjänster* den största enskilda andelen (32,2 %, 86 av 267). Jämförelse: *Webbmejl & Exchange* har 35,4 % med hybrid ML-KEM (8,3 % äldre TLS ≤ 1.2), medan övriga 219 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 41,1 % med hybrid ML-KEM (20,5 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Västra Götalands län — 2026-12-14.](https://talva.dev/pqc-index/se232-vastra-gotalands-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
