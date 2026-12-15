import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CraneCycle } from './CraneCycle.js';
import type { EmissionsAudit } from './EmissionsAudit.js';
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

export namespace AgvTransfer {
  export type PropertyKeys =
    | 'agvId'
    | 'createdAt'
    | 'cycleId'
    | 'destinationBlock'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'payloadWeightKg'
    | 'sourceBlock'
    | 'transferCompleted'
    | 'transferId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contributingTransfers: EmissionsAudit.ObjectSet;
    readonly originatingCycle: $SingleLinkAccessor<CraneCycle>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgvId'
     */
    readonly agvId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleId'
     */
    readonly cycleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationBlock'
     */
    readonly destinationBlock: $PropType['string'] | undefined;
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
     *   display name: 'PayloadWeightKg'
     */
    readonly payloadWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceBlock'
     */
    readonly sourceBlock: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferCompleted'
     */
    readonly transferCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferId'
     */
    readonly transferId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<AgvTransfer, AgvTransfer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AgvTransfer.Props = keyof AgvTransfer.Props,
  > = $Osdk.Instance<AgvTransfer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AgvTransfer.Props = keyof AgvTransfer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AgvTransfer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AgvTransfer';
  primaryKeyApiName: 'transferId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AgvTransfer.ObjectSet;
    props: AgvTransfer.Props;
    linksType: AgvTransfer.Links;
    strictProps: AgvTransfer.StrictProps;
    requiredProps: 'transferId';
    apiName: 'AgvTransfer';
    description: 'An automated guided vehicle transfer record tracking movement of containers between yard blocks and berth allocation.';
    displayName: 'AGV Transfer';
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
      contributingTransfers: $ObjectMetadata.Link<EmissionsAudit, true>;
      originatingCycle: $ObjectMetadata.Link<CraneCycle, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'transferId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgvId'
       */
      agvId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleId'
       */
      cycleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationBlock'
       */
      destinationBlock: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PayloadWeightKg'
       */
      payloadWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceBlock'
       */
      sourceBlock: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferCompleted'
       */
      transferCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferId'
       */
      transferId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.AgvTransfer';
    status: 'ACTIVE';
    titleProperty: 'transferId';
    type: 'object';
    visibility: undefined;
  };
}

export const AgvTransfer = {
  type: 'object',
  apiName: 'AgvTransfer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'transferId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AgvTransfer',
  },
} satisfies AgvTransfer & { internalDoNotUseMetadata: { rid: string } } as AgvTransfer;
