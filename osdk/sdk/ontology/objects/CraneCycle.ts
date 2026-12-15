import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StowagePlan } from './StowagePlan.js';
import type { AgvTransfer } from './AgvTransfer.js';
import type { BerthAllocation } from './BerthAllocation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CraneCycle {
  export type PropertyKeys =
    | 'allocationId'
    | 'completedAt'
    | 'containerId'
    | 'craneId'
    | 'createdAt'
    | 'cycleDurationSeconds'
    | 'cycleId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hoistHeightMeters'
    | 'planId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveringPlan: $SingleLinkAccessor<StowagePlan>;
    readonly downstreamTransfers: AgvTransfer.ObjectSet;
    readonly hostingAllocation: $SingleLinkAccessor<BerthAllocation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocationId'
     */
    readonly allocationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContainerId'
     */
    readonly containerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CraneId'
     */
    readonly craneId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleDurationSeconds'
     */
    readonly cycleDurationSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleId'
     */
    readonly cycleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoistHeightMeters'
     */
    readonly hoistHeightMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CraneCycle, CraneCycle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CraneCycle.Props = keyof CraneCycle.Props,
  > = $Osdk.Instance<CraneCycle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CraneCycle.Props = keyof CraneCycle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CraneCycle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CraneCycle';
  primaryKeyApiName: 'cycleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CraneCycle.ObjectSet;
    props: CraneCycle.Props;
    linksType: CraneCycle.Links;
    strictProps: CraneCycle.StrictProps;
    requiredProps: 'cycleId';
    apiName: 'CraneCycle';
    description: 'A single ship-to-shore crane movement cycle tracking hoist, trolley traverse, and lashing operations.';
    displayName: 'Crane Cycle';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coveringPlan: $ObjectMetadata.Link<StowagePlan, false>;
      downstreamTransfers: $ObjectMetadata.Link<AgvTransfer, true>;
      hostingAllocation: $ObjectMetadata.Link<BerthAllocation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cycleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocationId'
       */
      allocationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContainerId'
       */
      containerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CraneId'
       */
      craneId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleDurationSeconds'
       */
      cycleDurationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleId'
       */
      cycleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoistHeightMeters'
       */
      hoistHeightMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CraneCycle';
    status: 'ACTIVE';
    titleProperty: 'cycleId';
    type: 'object';
    visibility: undefined;
  };
}

export const CraneCycle = {
  type: 'object',
  apiName: 'CraneCycle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cycleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CraneCycle',
  },
} satisfies CraneCycle & { internalDoNotUseMetadata: { rid: string } } as CraneCycle;
