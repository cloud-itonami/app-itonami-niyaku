import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStowagePlan = defineObject({
  apiName: "StowagePlan",
  displayName: "Stowage Plan",
  pluralDisplayName: "Stowage Plans",
  description: "A computed stowage plan for a vessel call, encoding container-to-bay assignments, weight distribution, and anti-sway lashing requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselCallId: str(),
    planVersion: int(),
    totalWeightTonnes: dbl(),
    antiSwayRequired: bool(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCraneCycle = defineObject({
  apiName: "CraneCycle",
  displayName: "Crane Cycle",
  pluralDisplayName: "Crane Cycles",
  description: "A single STS (ship-to-shore) crane hoist cycle recording the movement of one container between vessel bay and yard stack.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    craneId: str(),
    cycleDurationSeconds: int(),
    containerIsoCode: str(),
    movementDirection: str(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgvTransfer = defineObject({
  apiName: "AgvTransfer",
  displayName: "AGV Transfer",
  pluralDisplayName: "AGV Transfers",
  description: "An automated guided vehicle transfer record tracking container movement between yard stacks and quay-side buffer zones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agvFleetId: str(),
    originStack: str(),
    destinationStack: str(),
    transferWeightTonnes: dbl(),
    dispatchedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBerthAllocation = defineObject({
  apiName: "BerthAllocation",
  displayName: "Berth Allocation",
  pluralDisplayName: "Berth Allocations",
  description: "A berth allocation record assigning a vessel to a specific quay berth slot within a defined time window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    berthSlot: str(),
    vesselImoNumber: str(),
    allocationWindowStart: ts(),
    allocationWindowEnd: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsAudit = defineObject({
  apiName: "EmissionsAudit",
  displayName: "Emissions Audit",
  pluralDisplayName: "Emissions Audits",
  description: "An emissions audit record capturing carbon intensity metrics for terminal operations during a defined reporting period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportingPeriodStart: ts(),
    reportingPeriodEnd: ts(),
    totalCo2Tonnes: dbl(),
    greenCrossCompliant: bool(),
    auditClosedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManifestAttestation = defineObject({
  apiName: "ManifestAttestation",
  displayName: "Manifest Attestation",
  pluralDisplayName: "Manifest Attestations",
  description: "A cryptographic attestation binding the cargo manifest to a validated execution mode, ensuring chain-of-custody integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestDigest: str(),
    issuedAt: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStowagePlanCoversCraneCycle = defineLink({
  apiName: "stowagePlanCoversCraneCycle",
  one: {
    object: objStowagePlan,
    metadata: {
      apiName: "craneCycles",
      displayName: "craneCycles",
      pluralDisplayName: "craneCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraneCycle,
    metadata: {
      apiName: "stowagePlan",
      displayName: "stowagePlan",
      pluralDisplayName: "stowagePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCraneCycleFeedsAgvTransfer = defineLink({
  apiName: "craneCycleFeedsAgvTransfer",
  one: {
    object: objCraneCycle,
    metadata: {
      apiName: "agvTransfers",
      displayName: "agvTransfers",
      pluralDisplayName: "agvTransfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgvTransfer,
    metadata: {
      apiName: "craneCycle",
      displayName: "craneCycle",
      pluralDisplayName: "craneCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBerthAllocationEnablesCraneCycle = defineLink({
  apiName: "berthAllocationEnablesCraneCycle",
  one: {
    object: objBerthAllocation,
    metadata: {
      apiName: "craneCycles",
      displayName: "craneCycles",
      pluralDisplayName: "craneCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraneCycle,
    metadata: {
      apiName: "berthAllocation",
      displayName: "berthAllocation",
      pluralDisplayName: "berthAllocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCraneCycleContributesToEmissionsAudit = defineLink({
  apiName: "craneCycleContributesToEmissionsAudit",
  one: {
    object: objCraneCycle,
    metadata: {
      apiName: "emissionsAudits",
      displayName: "emissionsAudits",
      pluralDisplayName: "emissionsAudits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionsAudit,
    metadata: {
      apiName: "craneCycle",
      displayName: "craneCycle",
      pluralDisplayName: "craneCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStowagePlanAttestedByManifestAttestation = defineLink({
  apiName: "stowagePlanAttestedByManifestAttestation",
  one: {
    object: objStowagePlan,
    metadata: {
      apiName: "manifestAttestations",
      displayName: "manifestAttestations",
      pluralDisplayName: "manifestAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManifestAttestation,
    metadata: {
      apiName: "stowagePlan",
      displayName: "stowagePlan",
      pluralDisplayName: "stowagePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "niyakuCargoHandlingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "niyakuCargoHandlingGovernedRecords",
      displayName: "niyakuCargoHandlingGovernedRecords",
      pluralDisplayName: "niyakuCargoHandlingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStowagePlan,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "niyakuCargoHandlingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "niyakuCargoHandlingDomainItems",
      displayName: "niyakuCargoHandlingDomainItems",
      pluralDisplayName: "niyakuCargoHandlingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStowagePlan,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGenerateStowagePlan = defineCreateObjectAction({
  objectType: objStowagePlan,
  apiName: "generate-stowage-plan",
  displayName: "Generate Stowage Plan",
  description: "Computes a new stowage plan for a vessel call, assigning containers to bays with weight distribution and anti-sway lashing requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselCallId: reqStr(),
    planVersion: reqInt(),
    totalWeightTonnes: reqDbl(),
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
  description: "Marks an STS crane hoist cycle as completed, recording duration, container ISO code, and movement direction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    craneId: reqStr(),
    cycleDurationSeconds: reqInt(),
    containerIsoCode: reqStr(),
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
  description: "Dispatches an AGV transfer between yard stacks, recording origin, destination, and container weight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agvFleetId: reqStr(),
    originStack: reqStr(),
    destinationStack: reqStr(),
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
  description: "Activates a berth allocation record, making the assigned quay slot available for the vessel within the defined window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    berthSlot: reqStr(),
    vesselImoNumber: reqStr(),
    allocationWindowStart: reqTs(),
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
  description: "Closes an emissions audit for the reporting period, finalizing CO2 totals and Green-Cross compliance determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
  description: "Issues a cryptographic manifest attestation binding the cargo manifest digest to a governed execution mode with egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    issuedAt: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
