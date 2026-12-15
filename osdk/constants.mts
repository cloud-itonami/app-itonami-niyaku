export const REPO_FULL_NAME = "cloud-itonami/app-itonami-niyaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-niyaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.niyakucargohandling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNiyaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Niyaku Cargo Handling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for automated port cargo handling operations covering stowage planning, crane cycles, AGV transfers, emissions auditing, and manifest attestation within the Tamaki artificial organism." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/niyaku-cargo-handling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StowagePlan": "planId",
  "CraneCycle": "cycleId",
  "AgvTransfer": "transferId",
  "EmissionsAudit": "auditId",
  "ManifestAttestation": "attestationId",
  "BerthAllocation": "allocationId"
} as const;
export const ACTION_BINDINGS = {
  "generate-stowage-plan": {
    "objectType": "StowagePlan",
    "primaryKey": "planId"
  },
  "complete-crane-cycle": {
    "objectType": "CraneCycle",
    "primaryKey": "cycleId"
  },
  "dispatch-agv-transfer": {
    "objectType": "AgvTransfer",
    "primaryKey": "transferId"
  },
  "close-emissions-audit": {
    "objectType": "EmissionsAudit",
    "primaryKey": "auditId"
  },
  "issue-manifest-attestation": {
    "objectType": "ManifestAttestation",
    "primaryKey": "attestationId"
  },
  "activate-berth-allocation": {
    "objectType": "BerthAllocation",
    "primaryKey": "allocationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
