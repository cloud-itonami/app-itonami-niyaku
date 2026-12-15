import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchAgvTransfer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agvId: {
      displayName: 'AgvId';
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
    cycleId: {
      displayName: 'CycleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    destinationBlock: {
      displayName: 'DestinationBlock';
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
    payloadWeightKg: {
      displayName: 'PayloadWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sourceBlock: {
      displayName: 'SourceBlock';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferCompleted: {
      displayName: 'TransferCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    transferId: {
      displayName: 'TransferId';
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
  };

  /**
   * Initiates an AGV transfer between yard blocks and assigns an available vehicle.
   */
  export interface Params {
    readonly agvId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly destinationBlock: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly payloadWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly sourceBlock: ActionParam.PrimitiveType<'string'>;

    readonly transferCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly transferId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates an AGV transfer between yard blocks and assigns an available vehicle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchAgvTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchAgvTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates an AGV transfer between yard blocks and assigns an available vehicle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agvId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cycleId]
 * @param {ActionParam.PrimitiveType<"string">} destinationBlock
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [payloadWeightKg]
 * @param {ActionParam.PrimitiveType<"string">} sourceBlock
 * @param {ActionParam.PrimitiveType<"boolean">} [transferCompleted]
 * @param {ActionParam.PrimitiveType<"string">} transferId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchAgvTransfer extends ActionDefinition<dispatchAgvTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchAgvTransfer';
    description: 'Initiates an AGV transfer between yard blocks and assigns an available vehicle.';
    displayName: 'Dispatch AGV Transfer';
    modifiedEntities: {
      AgvTransfer: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchAgvTransfer.ParamsDefinition;
    rid: 'ri.action.dispatch-agv-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-agv-transfer';

    signatures: dispatchAgvTransfer.Signatures;
  };
  apiName: 'dispatchAgvTransfer';
  type: 'action';
  unsanitizedApiName: 'dispatch-agv-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchAgvTransfer: dispatchAgvTransfer = {
  apiName: 'dispatchAgvTransfer',
  type: 'action',
  unsanitizedApiName: 'dispatch-agv-transfer',
  osdkMetadata: $osdkMetadata,
};
