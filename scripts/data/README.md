# US statistical area sources

`us-cbsa-2025.geo.json` contains all 935 official core-based statistical areas
(393 metropolitan and 542 micropolitan, including Puerto Rico). The map
publishes only the 387 metropolitan areas in the states and Washington, DC; the
generator drops the rest. It is an unmodified geometry conversion of the US
Census Bureau's 2025 cartographic boundary shapefile at 1:5 million scale:

https://www2.census.gov/geo/tiger/GENZ2025/shp/cb_2025_us_cbsa_5m.zip

`src/content/pqc-us-cbsas.json` supplies matching official county membership
from the July 2023 OMB delineation table, using the same CBSA codes:

https://www2.census.gov/programs-surveys/metro-micro/geographies/reference-files/2023/delineation-files/list1_2023.xlsx

County membership is used only for geographic ancestry, not a selectable
county map. The map uses the official CBSA polygons directly, which also
avoids mixing modern Connecticut planning regions with older county shapes.
CBSA areas may cross state borders and do not cover all rural land.

To update, convert the official shapefile to a GeoJSON FeatureCollection with
`code` (`US-M-<CBSA>`), `name` (Census NAMELSAD), and `kind` (`metropolitan` or
`micropolitan`) properties. Replace the corresponding county membership
catalogue in the same update. Run `bun run build:pqc-geo` to produce the static
map topology, then run the PQC map tests. The generator rejects mismatched
boundary and catalogue codes.