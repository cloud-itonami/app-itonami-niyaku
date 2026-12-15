import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeCraneCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocationId: {
      displayName: 'AllocationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    containerId: {
      displayName: 'ContainerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    craneId: {
      displayName: 'CraneId';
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
    cycleDurationSeconds: {
      displayName: 'CycleDurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    cycleId: {
      displayName: 'CycleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hoistHeightMeters: {
      displayName: 'HoistHeightMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    planId: {
      displayName: 'PlanId';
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
   * Marks a crane cycle as completed and records final hoist height, duration, and container placement.
   */
  export interface Params {
    readonly allocationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly containerId: ActionParam.PrimitiveType<'string'>;

    readonly craneId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly cycleId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoistHeightMeters: ActionParam.PrimitiveType<'double'>;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a crane cycle as completed and records final hoist height, duration, and container placement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeCraneCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeCraneCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a crane cycle as completed and records final hoist height, duration, and container placement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [allocationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"string">} containerId
 * @param {ActionParam.PrimitiveType<"string">} craneId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [cycleDurationSeconds]
 * @param {ActionParam.PrimitiveType<"string">} cycleId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hoistHeightMeters
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeCraneCycle extends ActionDefinition<completeCraneCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeCraneCycle';
    description: 'Marks a crane cycle as completed and records final hoist height, duration, and container placement.';
    displayName: 'Complete Crane Cycle';
    modifiedEntities: {
      CraneCycle: {
        created: true;
        modified: false;
      };
    };
    parameters: completeCraneCycle.ParamsDefinition;
    rid: 'ri.action.complete-crane-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-crane-cycle';

    signatures: completeCraneCycle.Signatures;
  };
  apiName: 'completeCraneCycle';
  type: 'action';
  unsanitizedApiName: 'complete-crane-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeCraneCycle: completeCraneCycle = {
  apiName: 'completeCraneCycle',
  type: 'action',
  unsanitizedApiName: 'complete-crane-cycle',
  osdkMetadata: $osdkMetadata,
};
