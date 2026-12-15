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
    allocationActive: {
      displayName: 'AllocationActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    allocationId: {
      displayName: 'AllocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    arrivalTime: {
      displayName: 'ArrivalTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    berthCode: {
      displayName: 'BerthCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTime: {
      displayName: 'DepartureTime';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    vesselId: {
      displayName: 'VesselId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates a berth allocation for a vessel, triggering downstream crane and AGV scheduling.
   */
  export interface Params {
    readonly allocationActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly allocationId: ActionParam.PrimitiveType<'string'>;

    readonly arrivalTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly berthCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a berth allocation for a vessel, triggering downstream crane and AGV scheduling.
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
 * Activates a berth allocation for a vessel, triggering downstream crane and AGV scheduling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allocationActive]
 * @param {ActionParam.PrimitiveType<"string">} allocationId
 * @param {ActionParam.PrimitiveType<"timestamp">} arrivalTime
 * @param {ActionParam.PrimitiveType<"string">} berthCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [departureTime]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselId
 */
export interface activateBerthAllocation extends ActionDefinition<activateBerthAllocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateBerthAllocation';
    description: 'Activates a berth allocation for a vessel, triggering downstream crane and AGV scheduling.';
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
