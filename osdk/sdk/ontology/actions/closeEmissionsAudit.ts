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
    auditId: {
      displayName: 'AuditId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditPassed: {
      displayName: 'AuditPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    energyConsumedKwh: {
      displayName: 'EnergyConsumedKwh';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    totalCo2Tonnes: {
      displayName: 'TotalCo2Tonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transferId: {
      displayName: 'TransferId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Finalizes an emissions audit by computing totals and determining compliance pass/fail.
   */
  export interface Params {
    readonly auditId: ActionParam.PrimitiveType<'string'>;

    readonly auditPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyConsumedKwh?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportingPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportingPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalCo2Tonnes: ActionParam.PrimitiveType<'double'>;

    readonly transferId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes an emissions audit by computing totals and determining compliance pass/fail.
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
 * Finalizes an emissions audit by computing totals and determining compliance pass/fail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditId
 * @param {ActionParam.PrimitiveType<"boolean">} [auditPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [energyConsumedKwh]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reportingPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} reportingPeriodStart
 * @param {ActionParam.PrimitiveType<"double">} totalCo2Tonnes
 * @param {ActionParam.PrimitiveType<"string">} [transferId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeEmissionsAudit extends ActionDefinition<closeEmissionsAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeEmissionsAudit';
    description: 'Finalizes an emissions audit by computing totals and determining compliance pass/fail.';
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
