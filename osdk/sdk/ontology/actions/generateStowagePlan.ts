import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateStowagePlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    antiSwayEnabled: {
      displayName: 'AntiSwayEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    bayCount: {
      displayName: 'BayCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalWeightTonnes: {
      displayName: 'TotalWeightTonnes';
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
    vesselId: {
      displayName: 'VesselId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Computes a new stowage plan for a vessel based on cargo inventory, weight distribution, and anti-sway constraints.
   */
  export interface Params {
    readonly antiSwayEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly bayCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly totalWeightTonnes: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes a new stowage plan for a vessel based on cargo inventory, weight distribution, and anti-sway constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateStowagePlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateStowagePlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes a new stowage plan for a vessel based on cargo inventory, weight distribution, and anti-sway constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} antiSwayEnabled
 * @param {ActionParam.PrimitiveType<"integer">} [bayCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"double">} totalWeightTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselId
 */
export interface generateStowagePlan extends ActionDefinition<generateStowagePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateStowagePlan';
    description: 'Computes a new stowage plan for a vessel based on cargo inventory, weight distribution, and anti-sway constraints.';
    displayName: 'Generate Stowage Plan';
    modifiedEntities: {
      StowagePlan: {
        created: true;
        modified: false;
      };
    };
    parameters: generateStowagePlan.ParamsDefinition;
    rid: 'ri.action.generate-stowage-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-stowage-plan';

    signatures: generateStowagePlan.Signatures;
  };
  apiName: 'generateStowagePlan';
  type: 'action';
  unsanitizedApiName: 'generate-stowage-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateStowagePlan: generateStowagePlan = {
  apiName: 'generateStowagePlan',
  type: 'action',
  unsanitizedApiName: 'generate-stowage-plan',
  osdkMetadata: $osdkMetadata,
};
