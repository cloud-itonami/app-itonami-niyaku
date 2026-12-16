import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeEmissionsAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditClosedAt: {
      displayName: 'AuditClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    greenCrossCompliant: {
      displayName: 'GreenCrossCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportingPeriodEnd: {
      displayName: 'ReportingPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportingPeriodStart: {
      displayName: 'ReportingPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalCo2Tonnes: {
      displayName: 'TotalCo2Tonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Closes an emissions audit for the reporting period, finalizing CO2 totals and Green-Cross compliance determination.
   */
  export interface Params {
    readonly auditClosedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly greenCrossCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportingPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportingPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalCo2Tonnes: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes an emissions audit for the reporting period, finalizing CO2 totals and Green-Cross compliance determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeEmissionsAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeEmissionsAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes an emissions audit for the reporting period, finalizing CO2 totals and Green-Cross compliance determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditClosedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [greenCrossCompliant]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportingPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} reportingPeriodStart
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} totalCo2Tonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeEmissionsAudit extends ActionDefinition<closeEmissionsAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeEmissionsAudit';
    description: 'Closes an emissions audit for the reporting period, finalizing CO2 totals and Green-Cross compliance determination.';
    displayName: 'Close Emissions Audit';
    modifiedEntities: {
      EmissionsAudit: {
        created: true;
        modified: false;
      };
    };
    parameters: closeEmissionsAudit.ParamsDefinition;
    rid: 'ri.action.close-emissions-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-emissions-audit';

    signatures: closeEmissionsAudit.Signatures;
  };
  apiName: 'closeEmissionsAudit';
  type: 'action';
  unsanitizedApiName: 'close-emissions-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeEmissionsAudit: closeEmissionsAudit = {
  apiName: 'closeEmissionsAudit',
  type: 'action',
  unsanitizedApiName: 'close-emissions-audit',
  osdkMetadata: $osdkMetadata,
};
