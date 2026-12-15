import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CraneCycle } from './CraneCycle.js';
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

export namespace BerthAllocation {
  export type PropertyKeys =
    | 'allocationActive'
    | 'allocationId'
    | 'arrivalTime'
    | 'berthCode'
    | 'createdAt'
    | 'departureTime'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselId';

  export interface Links {
    readonly allocatedCycles: CraneCycle.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocationActive'
     */
    readonly allocationActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AllocationId'
     */
    readonly allocationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArrivalTime'
     */
    readonly arrivalTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BerthCode'
     */
    readonly berthCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureTime'
     */
    readonly departureTime: $PropType['timestamp'] | undefined;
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
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VesselId'
     */
    readonly vesselId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BerthAllocation, BerthAllocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BerthAllocation.Props = keyof BerthAllocation.Props,
  > = $Osdk.Instance<BerthAllocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BerthAllocation.Props = keyof BerthAllocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BerthAllocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BerthAllocation';
  primaryKeyApiName: 'allocationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BerthAllocation.ObjectSet;
    props: BerthAllocation.Props;
    linksType: BerthAllocation.Links;
    strictProps: BerthAllocation.StrictProps;
    requiredProps: 'allocationId';
    apiName: 'BerthAllocation';
    description: 'A record assigning a vessel to a specific berth at the terminal, coordinating arrival and departure scheduling.';
    displayName: 'Berth Allocation';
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
      allocatedCycles: $ObjectMetadata.Link<CraneCycle, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'allocationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocationActive'
       */
      allocationActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AllocationId'
       */
      allocationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArrivalTime'
       */
      arrivalTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BerthCode'
       */
      berthCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureTime'
       */
      departureTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VesselId'
       */
      vesselId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BerthAllocation';
    status: 'ACTIVE';
    titleProperty: 'allocationId';
    type: 'object';
    visibility: undefined;
  };
}

export const BerthAllocation = {
  type: 'object',
  apiName: 'BerthAllocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'allocationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BerthAllocation',
  },
} satisfies BerthAllocation & { internalDoNotUseMetadata: { rid: string } } as BerthAllocation;
