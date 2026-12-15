import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-niyaku under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStowagePlan = defineObject({
  apiName: "StowagePlan",
  displayName: "Stowage Plan",
  pluralDisplayName: "Stowage Plans",
  description: "A computed plan for arranging cargo within a vessel's hold, including weight distribution, anti-sway parameters, and bay assignments.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    vesselId: str(),
    totalWeightTonnes: dbl(),
    antiSwayEnabled: bool(),
    bayCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCraneCycle = defineObject({
  apiName: "CraneCycle",
  displayName: "Crane Cycle",
  pluralDisplayName: "Crane Cycles",
  description: "A single ship-to-shore crane movement cycle tracking hoist, trolley traverse, and lashing operations.",
  primaryKeyPropertyApiName: "cycleId",
  titlePropertyApiName: "cycleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cycleId: str(),
    craneId: str(),
    containerId: str(),
    hoistHeightMeters: dbl(),
    cycleDurationSeconds: int(),
    completedAt: ts(),
    planId: str(),
    allocationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgvTransfer = defineObject({
  apiName: "AgvTransfer",
  displayName: "AGV Transfer",
  pluralDisplayName: "AGV Transfers",
  description: "An automated guided vehicle transfer record tracking movement of containers between yard blocks and berth allocation.",
  primaryKeyPropertyApiName: "transferId",
  titlePropertyApiName: "transferId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transferId: str(),
    agvId: str(),
    sourceBlock: str(),
    destinationBlock: str(),
    payloadWeightKg: dbl(),
    transferCompleted: bool(),
    cycleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsAudit = defineObject({
  apiName: "EmissionsAudit",
  displayName: "Emissions Audit",
  pluralDisplayName: "Emissions Audits",
  description: "An audit record tracking carbon emissions and energy consumption across cargo handling operations.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    reportingPeriodStart: ts(),
    reportingPeriodEnd: ts(),
    totalCo2Tonnes: dbl(),
    energyConsumedKwh: dbl(),
    auditPassed: bool(),
    transferId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManifestAttestation = defineObject({
  apiName: "ManifestAttestation",
  displayName: "Manifest Attestation",
  pluralDisplayName: "Manifest Attestations",
  description: "A cryptographic attestation record verifying the accuracy and completeness of a cargo manifest.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    manifestId: str(),
    didIdentifier: str(),
    signatureAlgorithm: str(),
    attestedAt: ts(),
    verified: bool(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBerthAllocation = defineObject({
  apiName: "BerthAllocation",
  displayName: "Berth Allocation",
  pluralDisplayName: "Berth Allocations",
  description: "A record assigning a vessel to a specific berth at the terminal, coordinating arrival and departure scheduling.",
  primaryKeyPropertyApiName: "allocationId",
  titlePropertyApiName: "allocationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    allocationId: str(),
    vesselId: str(),
    berthCode: str(),
    arrivalTime: ts(),
    departureTime: ts(),
    allocationActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlanCoversCycle = defineLink({
  apiName: "planCoversCycle",
  one: {
    object: objStowagePlan,
    metadata: {
      apiName: "coveredCycles",
      displayName: "coveredCycles",
      pluralDisplayName: "coveredCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraneCycle,
    metadata: {
      apiName: "coveringPlan",
      displayName: "coveringPlan",
      pluralDisplayName: "coveringPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkCycleMovesContainer = defineLink({
  apiName: "cycleMovesContainer",
  one: {
    object: objCraneCycle,
    metadata: {
      apiName: "downstreamTransfers",
      displayName: "downstreamTransfers",
      pluralDisplayName: "downstreamTransfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgvTransfer,
    metadata: {
      apiName: "originatingCycle",
      displayName: "originatingCycle",
      pluralDisplayName: "originatingCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cycleId",
});

export const linkTransferFeedsAudit = defineLink({
  apiName: "transferFeedsAudit",
  one: {
    object: objAgvTransfer,
    metadata: {
      apiName: "contributingTransfers",
      displayName: "contributingTransfers",
      pluralDisplayName: "contributingTransfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionsAudit,
    metadata: {
      apiName: "containingAudit",
      displayName: "containingAudit",
      pluralDisplayName: "containingAudit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transferId",
});

export const linkAllocationHostsCycle = defineLink({
  apiName: "allocationHostsCycle",
  one: {
    object: objBerthAllocation,
    metadata: {
      apiName: "allocatedCycles",
      displayName: "allocatedCycles",
      pluralDisplayName: "allocatedCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraneCycle,
    metadata: {
      apiName: "hostingAllocation",
      displayName: "hostingAllocation",
      pluralDisplayName: "hostingAllocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "allocationId",
});

export const linkPlanAttestedByManifest = defineLink({
  apiName: "planAttestedByManifest",
  one: {
    object: objStowagePlan,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManifestAttestation,
    metadata: {
      apiName: "attestedPlan",
      displayName: "attestedPlan",
      pluralDisplayName: "attestedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const actionGenerateStowagePlan = defineCreateObjectAction({
  objectType: objStowagePlan,
  apiName: "generate-stowage-plan",
  displayName: "Generate Stowage Plan",
  description: "Computes a new stowage plan for a vessel based on cargo inventory, weight distribution, and anti-sway constraints.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    vesselId: reqStr(),
    totalWeightTonnes: reqDbl(),
    antiSwayEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCraneCycle = defineCreateObjectAction({
  objectType: objCraneCycle,
  apiName: "complete-crane-cycle",
  displayName: "Complete Crane Cycle",
  description: "Marks a crane cycle as completed and records final hoist height, duration, and container placement.",
  status: "active",
  parameterConfiguration: {
    cycleId: reqStr(),
    craneId: reqStr(),
    containerId: reqStr(),
    hoistHeightMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchAgvTransfer = defineCreateObjectAction({
  objectType: objAgvTransfer,
  apiName: "dispatch-agv-transfer",
  displayName: "Dispatch AGV Transfer",
  description: "Initiates an AGV transfer between yard blocks and assigns an available vehicle.",
  status: "active",
  parameterConfiguration: {
    transferId: reqStr(),
    agvId: reqStr(),
    sourceBlock: reqStr(),
    destinationBlock: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseEmissionsAudit = defineCreateObjectAction({
  objectType: objEmissionsAudit,
  apiName: "close-emissions-audit",
  displayName: "Close Emissions Audit",
  description: "Finalizes an emissions audit by computing totals and determining compliance pass/fail.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    reportingPeriodStart: reqTs(),
    reportingPeriodEnd: reqTs(),
    totalCo2Tonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueManifestAttestation = defineCreateObjectAction({
  objectType: objManifestAttestation,
  apiName: "issue-manifest-attestation",
  displayName: "Issue Manifest Attestation",
  description: "Creates a cryptographic attestation for a cargo manifest using the operator's DID identity.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    manifestId: reqStr(),
    didIdentifier: reqStr(),
    signatureAlgorithm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateBerthAllocation = defineCreateObjectAction({
  objectType: objBerthAllocation,
  apiName: "activate-berth-allocation",
  displayName: "Activate Berth Allocation",
  description: "Activates a berth allocation for a vessel, triggering downstream crane and AGV scheduling.",
  status: "active",
  parameterConfiguration: {
    allocationId: reqStr(),
    vesselId: reqStr(),
    berthCode: reqStr(),
    arrivalTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
