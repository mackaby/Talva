# Postkvantskydd i Östra Mellansverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Östra Mellansverige (`SE12`, `se12-ostra-mellansverige`)
- **Release ID:** `se12-ostra-mellansverige/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:45Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se12-ostra-mellansverige/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Östra Mellansverige. 561 av 905 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 59,1 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 525 av 2 282 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **53,7 %** med hybrid ML-KEM / **46,3 %** utan hybrid ML-KEM. Observerat i urvalet: 1 232 med hybrid ML-KEM, 922 klassisk TLS 1.3 (40,8 %), 128 äldre TLS ≤ 1.2 (5,5 %) av 2 282 nåbara hemsidor (2 500 i urvalet, 218 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **40,9 %** med hybrid ML-KEM / **59,1 %** utan hybrid ML-KEM. Observerat i urvalet: 344 med hybrid ML-KEM, 388 klassisk TLS 1.3 (42,5 %), 173 äldre TLS ≤ 1.2 (16,6 %) av 905 nåbara domänbundna digitala tjänster hos 525 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +12,8 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 2 282 | 53,7 % (1 232) | 40,8 % (922) | 5,5 % (128) | 46,3 % (1 050) |
| Digitala tjänster (domänbundna subdomäner) | 905 | 40,9 % (344) | 42,5 % (388) | 16,6 % (173) | 59,1 % (561) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 46,3 % utan hybrid ML-KEM (95% CI: 44,3 % – 48,3 %, ±2.0 pp) / 53,7 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 59,1 % utan hybrid ML-KEM (95% CI: 55,1 % – 63,1 %, ±4.0 pp) / 40,9 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 56,2 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 80 | 46,3 % (37) | 28,8 % (23) | 25,0 % (20) | 53,8 % (43) |
| Portaler & e-tjänster | 247 | 40,1 % (99) | 37,7 % (93) | 22,3 % (55) | 59,9 % (148) |
| API:er & applikationer | 158 | 46,2 % (73) | 39,9 % (63) | 13,9 % (22) | 53,8 % (85) |
| VPN & fjärråtkomst | 142 | 17,6 % (25) | 50,7 % (72) | 31,7 % (45) | 82,4 % (117) |
| Webbmejl & Exchange | 278 | 39,6 % (110) | 49,3 % (137) | 11,2 % (31) | 60,4 % (168) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 22 | 63,6 % (14) | 36,4 % (8) | 0,0 % (0) | 36,4 % (8) |
| Storbolag / enterprise (Digitala tjänster) | 35 | 31,4 % (11) | 34,3 % (12) | 34,3 % (12) | 68,6 % (24) |
| Små & medelstora företag (SMF) (Hemsidor) | 1 956 | 54,4 % (1 064) | 39,7 % (777) | 5,9 % (115) | 45,6 % (892) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 677 | 41,4 % (280) | 43,4 % (294) | 15,2 % (103) | 58,6 % (397) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 304 | 50,7 % (154) | 45,1 % (137) | 4,3 % (13) | 49,3 % (150) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 193 | 27,5 % (53) | 42,5 % (82) | 30,1 % (58) | 72,5 % (140) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter). För säkrare delgruppsanalys (t.ex. VPN n = 660, portaler n = 1 048, API:er n = 578, inloggning n = 333), se riksrapporten för Sverige (`se-sweden`, n = 9 882): https://talva.dev/pqc-index/se-sweden/2026-12-14.*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 210 | 48,1 % (101) | 46,7 % (98) | 5,2 % (11) | 51,9 % (109) |
| Offentlig sektor & kommuner (Digitala tjänster) | 161 | 21,7 % (35) | 42,9 % (69) | 35,4 % (57) | 78,3 % (126) |
| Sjukvård & life science (Hemsidor) | 210 | 51,0 % (107) | 43,8 % (92) | 5,2 % (11) | 49,0 % (103) |
| Sjukvård & life science (Digitala tjänster) | 68 | 51,5 % (35) | 30,9 % (21) | 17,6 % (12) | 48,5 % (33) |
| Bank, finans & försäkring (Hemsidor) | 66 | 60,6 % (40) | 31,8 % (21) | 7,6 % (5) | 39,4 % (26) |
| Bank, finans & försäkring (Digitala tjänster) | 17 | 29,4 % (5) | 23,5 % (4) | 47,1 % (8) | 70,6 % (12) |
| Teknik, industri & övriga branscher (Hemsidor) | 1 724 | 54,8 % (945) | 39,4 % (679) | 5,8 % (100) | 45,2 % (779) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 632 | 40,0 % (253) | 44,8 % (283) | 15,2 % (96) | 60,0 % (379) |
| Utbildning & forskning (Hemsidor) | 72 | 54,2 % (39) | 44,4 % (32) | 1,4 % (1) | 45,8 % (33) |
| Utbildning & forskning (Digitala tjänster) | 27 | 59,3 % (16) | 40,7 % (11) | 0,0 % (0) | 40,7 % (11) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 2 500 utvalda via disproportionerligt stratifierat slumpurval ur 6 030 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (2 500 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `6825a94b36f76f5a4cea47b7`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (816 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (89 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 314 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 2 500):** Microsoft 365: 48,4 % (1 209) · Nordic/Managed Webhost: 17,0 % (424) · No MX: 12,3 % (308) · Other Third-Party MX: 8,8 % (220) · Google Workspace: 8,0 % (199) · Self-Hosted Domain MX: 4,5 % (112) · Cloud Email Security Gateway: 1,1 % (28).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (525 av 2 282 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (30,7 %, 278 av 905). Jämförelse: *Webbmejl & Exchange* har 39,6 % med hybrid ML-KEM (11,2 % äldre TLS ≤ 1.2), medan övriga 627 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 37,3 % med hybrid ML-KEM (22,6 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Östra Mellansverige — 2026-12-14.](https://talva.dev/pqc-index/se12-ostra-mellansverige/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
