# Postkvantskydd i Uppsala län (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Uppsala län (`SE121`, `se121-uppsala-lan`)
- **Release ID:** `se121-uppsala-lan/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:45Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se121-uppsala-lan/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se121-uppsala-lan/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Uppsala län. 101 av 177 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 56,7 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 103 av 449 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **52,1 %** med hybrid ML-KEM / **47,9 %** utan hybrid ML-KEM. Observerat i urvalet: 227 med hybrid ML-KEM, 195 klassisk TLS 1.3 (40,9 %), 27 äldre TLS ≤ 1.2 (7,0 %) av 449 nåbara hemsidor (500 i urvalet, 51 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **43,3 %** med hybrid ML-KEM / **56,7 %** utan hybrid ML-KEM. Observerat i urvalet: 76 med hybrid ML-KEM, 71 klassisk TLS 1.3 (40,3 %), 30 äldre TLS ≤ 1.2 (16,4 %) av 177 nåbara domänbundna digitala tjänster hos 103 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +8,8 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 449 | 52,1 % (227) | 40,9 % (195) | 7,0 % (27) | 47,9 % (222) |
| Digitala tjänster (domänbundna subdomäner) | 177 | 43,3 % (76) | 40,3 % (71) | 16,4 % (30) | 56,7 % (101) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 47,9 % utan hybrid ML-KEM (95% CI: 43,8 % – 52,0 %, ±4.1 pp) / 52,1 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 56,7 % utan hybrid ML-KEM (95% CI: 48,6 % – 64,8 %, ±8.1 pp) / 43,3 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 51,8 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 20 | 60,0 % (12) | 20,0 % (4) | 20,0 % (4) | 40,0 % (8) |
| Portaler & e-tjänster | 46 | 45,7 % (21) | 34,8 % (16) | 19,6 % (9) | 54,3 % (25) |
| API:er & applikationer | 40 | 45,0 % (18) | 37,5 % (15) | 17,5 % (7) | 55,0 % (22) |
| VPN & fjärråtkomst | 16 | 25,0 % (4) | 43,8 % (7) | 31,3 % (5) | 75,0 % (12) |
| Webbmejl & Exchange | 55 | 38,2 % (21) | 52,7 % (29) | 9,1 % (5) | 61,8 % (34) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Små & medelstora företag (SMF) (Hemsidor) | 373 | 50,1 % (187) | 43,2 % (161) | 6,7 % (25) | 49,9 % (186) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 136 | 42,6 % (58) | 41,2 % (56) | 16,2 % (22) | 57,4 % (78) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 72 | 51,4 % (37) | 45,8 % (33) | 2,8 % (2) | 48,6 % (35) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 34 | 47,1 % (16) | 41,2 % (14) | 11,8 % (4) | 52,9 % (18) |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 44 | 54,5 % (24) | 40,9 % (18) | 4,5 % (2) | 45,5 % (20) |
| Offentlig sektor & kommuner (Digitala tjänster) | 22 | 31,8 % (7) | 50,0 % (11) | 18,2 % (4) | 68,2 % (15) |
| Sjukvård & life science (Hemsidor) | 53 | 32,1 % (17) | 58,5 % (31) | 9,4 % (5) | 67,9 % (36) |
| Sjukvård & life science (Digitala tjänster) | 16 | 56,3 % (9) | 43,8 % (7) | 0,0 % (0) | 43,8 % (7) |
| Bank, finans & försäkring (Hemsidor) | 15 | 53,3 % (8) | 33,3 % (5) | 13,3 % (2) | 46,7 % (7) |
| Bank, finans & försäkring (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |
| Teknik, industri & övriga branscher (Hemsidor) | 314 | 53,2 % (167) | 41,1 % (129) | 5,7 % (18) | 46,8 % (147) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 120 | 42,5 % (51) | 40,0 % (48) | 17,5 % (21) | 57,5 % (69) |
| Utbildning & forskning (Hemsidor) | 23 | 47,8 % (11) | 52,2 % (12) | 0,0 % (0) | 52,2 % (12) |
| Utbildning & forskning (Digitala tjänster) | < 15 (maskerad) | — | — | — | — |

*Delgrupper med färre än 15 nåbara enheter redovisas inte separat av anonymitetsskäl (inklusive rader för digitala tjänster inom enskilda branscher/storlekar som understiger 15).*

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 500 utvalda via disproportionerligt stratifierat slumpurval ur 1 227 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (3 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `71018f7d36c6b612d182fa91`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (160 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (17 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 78 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 500):** Microsoft 365: 44,8 % (224) · Nordic/Managed Webhost: 18,4 % (92) · No MX: 13,4 % (67) · Google Workspace: 9,4 % (47) · Other Third-Party MX: 8,6 % (43) · Self-Hosted Domain MX: 5,2 % (26) · Cloud Email Security Gateway: 0,2 % (1).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (103 av 449 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (31,1 %, 55 av 177). Jämförelse: *Webbmejl & Exchange* har 38,2 % med hybrid ML-KEM (9,1 % äldre TLS ≤ 1.2), medan övriga 122 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 45,1 % med hybrid ML-KEM (20,5 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Uppsala län — 2026-12-14.](https://talva.dev/pqc-index/se121-uppsala-lan/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
