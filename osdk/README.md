<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-niyaku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-niyaku-v1`
- **Display Name**: Niyaku Cargo Handling Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `niyakuCargoHandlingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `niyakuCargoHandlingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `StowagePlan` (PK: `entityId`) — A computed stowage plan for a vessel call, encoding container-to-bay assignments, weight distribution, and anti-sway lashing requirements.
- `CraneCycle` (PK: `entityId`) — A single STS (ship-to-shore) crane hoist cycle recording the movement of one container between vessel bay and yard stack.
- `AgvTransfer` (PK: `entityId`) — An automated guided vehicle transfer record tracking container movement between yard stacks and quay-side buffer zones.
- `BerthAllocation` (PK: `entityId`) — A berth allocation record assigning a vessel to a specific quay berth slot within a defined time window.
- `EmissionsAudit` (PK: `entityId`) — An emissions audit record capturing carbon intensity metrics for terminal operations during a defined reporting period.
- `ManifestAttestation` (PK: `entityId`) — A cryptographic attestation binding the cargo manifest to a validated execution mode, ensuring chain-of-custody integrity.
