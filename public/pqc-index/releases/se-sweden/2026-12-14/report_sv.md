# Postkvantskydd i Sverige (2026-12-14)

> **Strukturerat dataunderlag (Markdown) från Talva Research.** Kommersiell upplysning: Talva utvecklar mjukvara och plattformar med postkvantsäkerhet. Underlaget innehåller enbart aggregerade mätdata; inga enskilda organisationer namnges.

## Metadata & källor
- **Region:** Sverige (`SE`, `se-sweden`)
- **Release ID:** `se-sweden/2026-12-14`
- **Mätdatum:** 14 december 2026 (`2026-12-14T20:37:58Z`)
- **Metod:** v4 (stratified_probability)
- **Rapport-URL:** https://talva.dev/pqc-index/se-sweden/2026-12-14
- **Markdown-version:** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/report_sv.md
- **Öppen data (CSV):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/aggregate.csv
- **Fullständig metod:** https://talva.dev/research/methodology
- **Pressgrafik (PNG, utan rubrik):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/chart_sv.png
- **Pressgrafik (SVG, utan rubrik):** https://talva.dev/pqc-index/releases/se-sweden/2026-12-14/chart_sv.svg
- **Regulatorisk kontext:** MSB / Säkerhetspolisen / EU:s PQC-färdplan (2026–2030)

## Huvudresultat (både med och utan hybrid ML-KEM)

Den 14 december 2026 testade Talva Research anslutningar i Sverige. 2 345 av 3 826 digitala tjänster i urvalet använde inte postkvantskydd med ML-KEM. Den viktade uppskattningen för regionen är 55,6 %.

**Avgränsning:** Siffran för digitala tjänster avser specifikt **domänbundna tjänster på organisationens egen domän (egen drift och webbhotell)** — upptäckta hos 2 220 av 9 048 organisationer med nåbar hemsida — inte externa molntjänster på tredjepartsdomäner (som Microsoft 365 eller Google Workspace).

- **Hemsidor (publik huvudsida)** (viktad skattning): **57,4 %** med hybrid ML-KEM / **42,6 %** utan hybrid ML-KEM. Observerat i urvalet: 5 075 med hybrid ML-KEM, 3 517 klassisk TLS 1.3 (37,8 %), 456 äldre TLS ≤ 1.2 (4,8 %) av 9 048 nåbara hemsidor (9 882 i urvalet, 834 ej nåbara).
- **Digitala tjänster (domänbundna subdomäner)** (viktad skattning): **44,4 %** med hybrid ML-KEM / **55,6 %** utan hybrid ML-KEM. Observerat i urvalet: 1 481 med hybrid ML-KEM, 1 629 klassisk TLS 1.3 (40,5 %), 716 äldre TLS ≤ 1.2 (15,2 %) av 3 826 nåbara domänbundna digitala tjänster hos 2 220 organisationer i urvalet.
- **Skillnad (digitala tjänster minus hemsidor):** +13,0 procentenheter högre andel utan hybrid ML-KEM på domänbundna digitala tjänster jämfört med hemsidor.

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Hemsidor (publik huvudsida) | 9 048 | 57,4 % (5 075) | 37,8 % (3 517) | 4,8 % (456) | 42,6 % (3 973) |
| Digitala tjänster (domänbundna subdomäner) | 3 826 | 44,4 % (1 481) | 40,5 % (1 629) | 15,2 % (716) | 55,6 % (2 345) |

## Statistisk osäkerhet (95 % konfidensintervall)
- **Hemsidor (viktad skattning):** 42,6 % utan hybrid ML-KEM (95% CI: 40,8 % – 44,4 %, ±1.8 pp) / 57,4 % med hybrid ML-KEM.
- **Digitala tjänster (klusterrobust viktad skattning):** 55,6 % utan hybrid ML-KEM (95% CI: 51,8 % – 59,4 %, ±3.8 pp) / 44,4 % med hybrid ML-KEM.
- **Exponering på organisationsnivå:** 51,9 % av organisationerna med nåbara digitala tjänster hade minst en tjänst utan hybrid ML-KEM.
- **Om viktning (disproportionerligt stratifierat slumpurval):** Etablerade organisationer (≥11 anställda och offentlig sektor) översamplas inom varje län (upp till 65 % av urvalet, max 70 % per stratum) för hög precision på domänbundna driftstjänster, varefter Horvitz-Thompson- och klusterkvotsviktningen viktar tillbaka varje stratum med dess exakta urvalssannolikhet (N_h / n_h). Därför kan den viktade skattningen skilja sig från det oviktade urvalet även inom ett enskilt län.

## Uppdelning per tjänstetyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter).*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Inloggning & SSO / IdP | 333 | 34,8 % (116) | 37,2 % (124) | 27,9 % (93) | 65,2 % (217) |
| Portaler & e-tjänster | 1 048 | 40,6 % (425) | 37,3 % (391) | 22,1 % (232) | 59,4 % (623) |
| API:er & applikationer | 578 | 47,8 % (276) | 36,5 % (211) | 15,7 % (91) | 52,2 % (302) |
| VPN & fjärråtkomst | 660 | 21,7 % (143) | 49,5 % (327) | 28,8 % (190) | 78,3 % (517) |
| Webbmejl & Exchange | 1 207 | 43,2 % (521) | 47,7 % (576) | 9,1 % (110) | 56,8 % (686) |

## Uppdelning per organisationstyp (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter).*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Storbolag / enterprise (Hemsidor) | 108 | 68,5 % (74) | 24,1 % (26) | 7,4 % (8) | 31,5 % (34) |
| Storbolag / enterprise (Digitala tjänster) | 139 | 41,7 % (58) | 36,7 % (51) | 21,6 % (30) | 58,3 % (81) |
| Små & medelstora företag (SMF) (Hemsidor) | 7 838 | 55,9 % (4 378) | 39,2 % (3 071) | 5,0 % (389) | 44,1 % (3 460) |
| Små & medelstora företag (SMF) (Digitala tjänster) | 2 897 | 41,8 % (1 211) | 42,9 % (1 244) | 15,3 % (442) | 58,2 % (1 686) |
| Offentlig sektor, utbildning & forskning (Hemsidor) | 1 102 | 56,5 % (623) | 38,1 % (420) | 5,4 % (59) | 43,5 % (479) |
| Offentlig sektor, utbildning & forskning (Digitala tjänster) | 790 | 26,8 % (212) | 42,3 % (334) | 30,9 % (244) | 73,2 % (578) |

## Uppdelning per bransch (oviktat urval)

*Obs: Delgrupperna nedan är oviktade urvalssiffror utan regionala konfidensintervall. I små delgrupper (särskilt n = 15–35, där flera tjänster kan tillhöra samma organisation) är den statistiska osäkerheten stor (lätt ±15–20 procentenheter).*

| Segment | Testade (n) | Med hybrid ML-KEM | Klassisk TLS 1.3 | Äldre TLS ≤ 1.2 | Utan hybrid ML-KEM |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Offentlig sektor & kommuner (Hemsidor) | 807 | 55,5 % (448) | 38,5 % (311) | 5,9 % (48) | 44,5 % (359) |
| Offentlig sektor & kommuner (Digitala tjänster) | 666 | 23,7 % (158) | 41,7 % (278) | 34,5 % (230) | 76,3 % (508) |
| Sjukvård & life science (Hemsidor) | 751 | 56,1 % (421) | 39,8 % (299) | 4,1 % (31) | 43,9 % (330) |
| Sjukvård & life science (Digitala tjänster) | 237 | 44,7 % (106) | 40,9 % (97) | 14,3 % (34) | 55,3 % (131) |
| Bank, finans & försäkring (Hemsidor) | 262 | 58,4 % (153) | 35,9 % (94) | 5,7 % (15) | 41,6 % (109) |
| Bank, finans & försäkring (Digitala tjänster) | 90 | 45,6 % (41) | 30,0 % (27) | 24,4 % (22) | 54,4 % (49) |
| Teknik, industri & övriga branscher (Hemsidor) | 6 997 | 56,0 % (3 920) | 38,9 % (2 724) | 5,0 % (353) | 44,0 % (3 077) |
| Teknik, industri & övriga branscher (Digitala tjänster) | 2 723 | 41,5 % (1 129) | 43,2 % (1 176) | 15,4 % (418) | 58,5 % (1 594) |
| Utbildning & forskning (Hemsidor) | 231 | 57,6 % (133) | 38,5 % (89) | 3,9 % (9) | 42,4 % (98) |
| Utbildning & forskning (Digitala tjänster) | 110 | 42,7 % (47) | 46,4 % (51) | 10,9 % (12) | 57,3 % (63) |

## Urval, metod & begränsningar
- **Urvalsramens källor:** Overture Maps Places (2026-11-18.0) + BigPicture Global Company Dataset (2023 Q4)
- **Urvalsram (N) och urval (n):** 9 882 utvalda via disproportionerligt stratifierat slumpurval ur 44 659 huvudkontorsverifierade organisationer i **Overture Maps Places (2026-11-18.0)** och BigPicture (9 882 lösta domäner). Urvalsramen omfattar lokala B2B-företag, vård, skola/utbildning och offentlig sektor (utan rikskedjor, konsumenthandel, restauranger, klubbar/BRF:er), där etablerade organisationer (≥11 anställda och offentlig sektor) översamplas upp till 65 % av länets urval (max 70 % per stratum) och viktas tillbaka med exakta Horvitz-Thompson-vikter.
- **Strikt partiellt urval & anonymitet:** Varje län och stratum begränsas till högst 70 % av verifierade organisationer och högst 500 per län (minst 30 % exkluderas alltid). Delgrupper med färre än 15 nåbara enheter maskeras (0 maskerade delgrupper/tjänsterader i denna rapport). Enskilda företagsnamn och domäner publiceras aldrig.
- **Passiv TLS-mätning:** OpenSSL 4.1.0 mot `X25519MLKEM768:SecP256r1MLKEM768:SecP384r1MLKEM1024:X25519:prime256v1:secp384r1` på TCP/443 (endast standardiserad passiv TLS-handskakning — ingen inloggning eller aktiv sårbarhetsskanning).
- **Urvalets fingeravtryck:** `15316e9da575a91c4b059367`
- **Upptäcktsmetod för digitala tjänster:** 92 svenska och engelska standardnamn (VPN, Citrix, RDS, intranät, ADFS, portaler, API:er, mejl) via wildcard-skyddad DNS (3 433 nåbara slutpunkter) kombinerat med publika länkar från organisationernas egna hemsidor (393 nåbara slutpunkter). **MX-verifierat webbmejlfilter:** 1 206 vilande/kvarlämnade `webmail.*`/`mail.*`-subdomäner på organisationer vars aktiva DNS MX pekar på Microsoft 365 eller Google Workspace har exkluderats så att endast MX-verifierad webbmejl räknas.
- **E-postinfrastruktur (publik DNS MX, n = 9 882):** Microsoft 365: 45,6 % (4 508) · Nordic/Managed Webhost: 18,1 % (1 785) · No MX: 12,5 % (1 232) · Other Third-Party MX: 10,6 % (1 048) · Google Workspace: 7,9 % (783) · Self-Hosted Domain MX: 4,5 % (445) · Cloud Email Security Gateway: 0,8 % (81).

## Teknisk tolkning & begränsningar
- **Hur digitala tjänster hittas (urvalseffekt mot domänbundna tjänster):** Digitala tjänster identifieras passivt via vanliga tjänstesubdomäner under organisationens egen domän (`vpn.*`, `mail.*`, `portal.*`, `login.*`, `api.*` m.fl.). Organisationer som enbart använder molntjänster på tredjepartsdomäner (t.ex. Microsoft 365 eller Google Workspace utan egna subdomäner) fångas inte upp i denna kategori. Det är huvudskälet till att digitala tjänster hittas hos en delmängd av organisationerna (2 220 av 9 048 med nåbar hemsida) — lagret mäter specifikt **domänbundna tjänster (egen drift och webbhotell på egen domän)**.
- **Tjänstefördelning i totalen:** Totalsiffran för digitala tjänster väger samman alla upptäckta domänbundna slutpunkter (egen drift och webbhotell på egen domän). I denna region utgör *Webbmejl & Exchange* den största enskilda andelen (31,5 %, 1 207 av 3 826). Jämförelse: *Webbmejl & Exchange* har 43,2 % med hybrid ML-KEM (9,1 % äldre TLS ≤ 1.2), medan övriga 2 619 tjänster **exklusive webbmejl** (inloggning, portaler, API:er, VPN) har 36,7 % med hybrid ML-KEM (23,1 % äldre TLS ≤ 1.2). Se respektive tjänstetyp separat i tabellen ovan.
- **Datakällor och branschkategorier:** Urvalsramen kombinerar färska **Overture Maps Places (2026-11-18.0)** (en-länsverifierade B2B-företag, vård, skola och offentliga verksamheter) med företagsregistret från BigPicture (Q4 2023) för storleks- och branschklassning av etablerade bolag. Kategorin *Teknik, industri & övriga branscher* är en bred samlingsgrupp för kommersiella bolag utanför offentlig sektor, vård, finans och högre utbildning.
- **”Utan hybrid ML-KEM” betyder inte okrypterat i dag:** Anslutningar i kategorin *Klassisk TLS 1.3* använder modern kryptering som är säker mot dagens klassiska datorer, men saknar postkvantskydd mot framtida kvantdatorer (*Harvest Now, Decrypt Later*). Anslutningar i *Äldre TLS ≤ 1.2* saknar helt stöd för TLS 1.3 och kan inte slå på hybrid ML-KEM utan uppgradering.
- **Vad VPN-siffrorna mäter:** Mätningen avser HTTPS/SSL-VPN-portaler på TCP/443 (exempelvis Cisco, Fortinet, Palo Alto, Citrix, Ivanti) där TLS utgör tunneln eller inloggnings-/nyckelutbyteslagret. UDP-baserade IPSec/IKEv2- och WireGuard-tunnlar mäts inte i denna TLS-studie.
- **Varför hemsidor ofta ligger före digitala tjänster:** Publika hemsidor drivs ofta via stora CDN- och webbhotellstjänster som aktiverar hybrid ML-KEM automatiskt, medan inloggning, portaler, mejl och VPN oftare drivs i egen eller leverantörsspecifik infrastruktur som kräver aktiv uppdatering.

## Källa och utgivare

Föreslagen källhänvisning vid citering:

[Källa: Talva Research, Postkvantindex för Sverige — 2026-12-14.](https://talva.dev/pqc-index/se-sweden/2026-12-14)

> **Om Talva**
>
> Talva utvecklar en plattform för AI-applikationer med stöd för postkvantkryptering. Företagets forskningsprogram Talva Research står bakom Postkvantindex.
