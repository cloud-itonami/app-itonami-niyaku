import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateBerthAllocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocationWindowEnd: {
      displayName: 'AllocationWindowEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    allocationWindowStart: {
      displayName: 'AllocationWindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    berthSlot: {
      displayName: 'BerthSlot';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    vesselImoNumber: {
      displayName: 'VesselImoNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates a berth allocation record, making the assigned quay slot available for the vessel within the defined window.
   */
  export interface Params {
    readonly allocationWindowEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly allocationWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly berthSlot: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselImoNumber: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a berth allocation record, making the assigned quay slot available for the vessel within the defined window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateBerthAllocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateBerthAllocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a berth allocation record, making the assigned quay slot available for the vessel within the defined window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocationWindowEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} allocationWindowStart
 * @param {ActionParam.PrimitiveType<"string">} berthSlot
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselImoNumber
 */
export interface activateBerthAllocation extends ActionDefinition<activateBerthAllocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateBerthAllocation';
    description: 'Activates a berth allocation record, making the assigned quay slot available for the vessel within the defined window.';
    displayName: 'Activate Berth Allocation';
    modifiedEntities: {
      BerthAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: activateBerthAllocation.ParamsDefinition;
    rid: 'ri.action.activate-berth-allocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-berth-allocation';

    signatures: activateBerthAllocation.Signatures;
  };
  apiName: 'activateBerthAllocation';
  type: 'action';
  unsanitizedApiName: 'activate-berth-allocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateBerthAllocation: activateBerthAllocation = {
  apiName: 'activateBerthAllocation',
  type: 'action',
  unsanitizedApiName: 'activate-berth-allocation',
  osdkMetadata: $osdkMetadata,
};
