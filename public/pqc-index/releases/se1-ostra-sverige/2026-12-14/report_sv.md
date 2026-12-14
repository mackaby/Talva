# Postkvantskydd i Östra Sverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Östra Sverige (`SE1`, `se1-ostra-sverige`)
- **Release ID:** `se1-ostra-sverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:45Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se1-ostra-sverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Östra Sverige. 681 av 1 155 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 51,3 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 658 av 2 750 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **60,3 %** med hybrid ML-KEM / **39,7 %** utan hybrid ML-KEM. Observerat i urvalet: 1 534 med hybrid ML-KEM, 1 065 klassisk TLS 1.3 (35,0 %), 151 äldre TLS ≤ 1.2 (4,6 %) av 2 750 nåbara hemsidor (3 000 i urvalet, 250 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **48,7 %** med hybrid ML-KEM / **51,3 %** utan hybrid ML-KEM. Observerat i urvalet: 474 med hybrid ML-KEM, 470 klassisk TLS 1.3 (35,8 %), 211 äldre TLS ≤ 1.2 (15,5 %) av 1 155 nåbara domänbundna digitala tjänster hos 658 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +11,6 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 2 750 | 60,3 % (1 534) | 35,0 % (1 065) | 4,6 % (151) | 39,7 % (1 216) |
| Digitala tjänster (domänbundna subdomäner) | 1 155 | 48,7 % (474) | 35,8 % (470) | 15,5 % (211) | 51,3 % (681) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 39,7 % utan hybrid ML-KEM (95% CI: 36,5 % – 42,9 %, ±3.2 pp) / 60,3 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 51,3 % utan hybrid ML-KEM (95% CI: 44,6 % – 58,0 %, ±6.7 pp) / 48,7 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 47,9 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 102 | 47,1 % (48) | 27,5 % (28) | 25,5 % (26) | 52,9 % (54) |
| Portaler & e-tjänster | 320 | 45,6 % (146) | 33,4 % (107) | 20,9 % (67) | 54,4 % (174) |
| API:er & applikationer | 226 | 49,1 % (111) | 36,3 % (82) | 14,6 % (33) | 50,9 % (115) |
| VPN & fjärråtkomst | 173 | 19,1 % (33) | 50,3 % (87) | 30,6 % (53) | 80,9 % (140) |
| Webbmejl & Exchange | 334 | 40,7 % (136) | 49,7 % (166) | 9,6 % (32) | 59,3 % (198) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 40 | 70,0 % (28) | 25,0 % (10) | 5,0 % (2) | 30,0 % (12) |
| Storbolag / enterprise (Digitala tjänster) | 59 | 39,0 % (23) | 28,8 % (17) | 32,2 % (19) | 61,0 % (36) |
| Små & medelstora företag (SMF) (Hemsidor) | 2 353 | 56,1 % (1 321) | 38,3 % (901) | 5,6 % (131) | 43,9 % (1 032) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 874 | 44,5 % (389) | 41,2 % (360) | 14,3 % (125) | 55,5 % (485) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 357 | 51,8 % (185) | 43,1 % (154) | 5,0 % (18) | 48,2 % (172) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 222 | 27,9 % (62) | 41,9 % (93) | 30,2 % (67) | 72,1 % (160) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 243 | 49,8 % (121) | 44,9 % (109) | 5,3 % (13) | 50,2 % (122) |
| Offentlig sektor & kommuner (Digitala tjänster) | 187 | 23,5 % (44) | 41,2 % (77) | 35,3 % (66) | 76,5 % (143) |
| Sjukvård & life science (Hemsidor) | 254 | 53,9 % (137) | 41,3 % (105) | 4,7 % (12) | 46,1 % (117) |
| Sjukvård & life science (Digitala tjänster) | 89 | 51,7 % (46) | 28,1 % (25) | 20,2 % (18) | 48,3 % (43) |
| Bank, finans & försäkring (Hemsidor) | 87 | 56,3 % (49) | 34,5 % (30) | 9,2 % (8) | 43,7 % (38) |
| Bank, finans & försäkring (Digitala tjänster) | 31 | 41,9 % (13) | 25,8 % (8) | 32,3 % (10) | 58,1 % (18) |
| Teknik, industri & övriga branscher (Hemsidor) | 2 077 | 56,8 % (1 179) | 37,7 % (784) | 5,5 % (114) | 43,2 % (898) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 819 | 43,3 % (355) | 42,4 % (347) | 14,3 % (117) | 56,7 % (464) |
| Utbildning & forskning (Hemsidor) | 89 | 53,9 % (48) | 41,6 % (37) | 4,5 % (4) | 46,1 % (41) |
| Utbildning & forskning (Digitala tjänster) | 29 | 55,2 % (16) | 44,8 % (13) | 0,0 % (0) | 44,8 % (13) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 3 000 utvalda via disproportionerligt stratifierat slumpurval ur 19 827 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (3 000 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `b293e50d2db417372f10517c`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (1 037 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (118 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 368 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 3 000):** Microsoft 365: 47,6 % (1 429) · Nordic/Managed Webhost: 16,6 % (499) · No MX: 11,9 % (357) · Google Workspace: 9,6 % (288) · Other Third-Party MX: 8,6 % (257) · Self-Hosted Domain MX: 4,5 % (134) · Cloud Email Security Gateway: 1,2 % (36).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (658 av 2 750 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (28,9 %, 334 av 1 155). Jämförelse: *Webbmejl & Exchange* har 40,7 % med hybrid ML-KEM (9,6 % äldre TLS ≤ 1.2), medan övriga 821 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 41,2 % med hybrid ML-KEM (21,8 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Östra Sverige — 2026-12-14.](https://talva.dev/pqc-index/se1-ostra-sverige/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
