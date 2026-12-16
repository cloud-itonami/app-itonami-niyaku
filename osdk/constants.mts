export const REPO_FULL_NAME = "cloud-itonami/app-itonami-niyaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-niyaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.niyakucargohandling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNiyaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Niyaku Cargo Handling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Port-side cargo handling ontology covering stowage planning, crane cycles, AGV transfers, berth allocation, emissions auditing, and manifest attestation for the niyaku automated terminal organism." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "niyakuCargoHandlingToRepositoryAnchor",
    "fromObject": "StowagePlan",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "niyakuCargoHandlingToCanonicalParent",
    "fromObject": "StowagePlan",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/niyaku-cargo-handling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StowagePlan": "entityId",
  "CraneCycle": "entityId",
  "AgvTransfer": "entityId",
  "BerthAllocation": "entityId",
  "EmissionsAudit": "entityId",
  "ManifestAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-stowage-plan": {
    "objectType": "StowagePlan",
    "primaryKey": "entityId"
  },
  "complete-crane-cycle": {
    "objectType": "CraneCycle",
    "primaryKey": "entityId"
  },
  "dispatch-agv-transfer": {
    "objectType": "AgvTransfer",
    "primaryKey": "entityId"
  },
  "activate-berth-allocation": {
    "objectType": "BerthAllocation",
    "primaryKey": "entityId"
  },
  "close-emissions-audit": {
    "objectType": "EmissionsAudit",
    "primaryKey": "entityId"
  },
  "issue-manifest-attestation": {
    "objectType": "ManifestAttestation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
