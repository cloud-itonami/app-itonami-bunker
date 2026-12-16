<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-bunker — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-bunker-v1`
- **Display Name**: Bunker Fuel Procurement Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `bunkerFuelProcurementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `bunkerFuelProcurementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Vessel` (PK: `entityId`) — A maritime vessel that consumes bunker fuel and is subject to MARPOL Annex VI sulphur emission limits.
- `BunkerDeliveryNote` (PK: `entityId`) — A BDN recording the receipt of bunker fuel at a vessel, including quantity, grade, and supplier details.
- `FuelSample` (PK: `entityId`) — A quality test sample taken from a bunker delivery for laboratory analysis of sulphur, vanadium, and cat fines.
- `MarpolComplianceRecord` (PK: `entityId`) — A regulatory compliance record evaluating a vessel's fuel against MARPOL Annex VI sulphur emission thresholds.
- `SupplierAgreement` (PK: `entityId`) — A contractual agreement between a bunker fuel supplier and a vessel operator governing supply terms and pricing.
- `FuelConsumptionLog` (PK: `entityId`) — A log entry recording fuel consumed by a vessel during a voyage, used for CO2 emission aggregation.
