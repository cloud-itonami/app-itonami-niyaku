import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CraneCycle } from './CraneCycle.js';
import type { ManifestAttestation } from './ManifestAttestation.js';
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

export namespace StowagePlan {
  export type PropertyKeys =
    | 'antiSwayEnabled'
    | 'bayCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'planId'
    | 'totalWeightTonnes'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselId';

  export interface Links {
    readonly attestations: ManifestAttestation.ObjectSet;
    readonly coveredCycles: CraneCycle.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AntiSwayEnabled'
     */
    readonly antiSwayEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BayCount'
     */
    readonly bayCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalWeightTonnes'
     */
    readonly totalWeightTonnes: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StowagePlan, StowagePlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StowagePlan.Props = keyof StowagePlan.Props,
  > = $Osdk.Instance<StowagePlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StowagePlan.Props = keyof StowagePlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StowagePlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StowagePlan';
  primaryKeyApiName: 'planId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StowagePlan.ObjectSet;
    props: StowagePlan.Props;
    linksType: StowagePlan.Links;
    strictProps: StowagePlan.StrictProps;
    requiredProps: 'planId';
    apiName: 'StowagePlan';
    description: "A computed plan for arranging cargo within a vessel's hold, including weight distribution, anti-sway parameters, and bay assignments.";
    displayName: 'Stowage Plan';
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
      attestations: $ObjectMetadata.Link<ManifestAttestation, true>;
      coveredCycles: $ObjectMetadata.Link<CraneCycle, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'planId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AntiSwayEnabled'
       */
      antiSwayEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BayCount'
       */
      bayCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWeightTonnes'
       */
      totalWeightTonnes: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.StowagePlan';
    status: 'ACTIVE';
    titleProperty: 'planId';
    type: 'object';
    visibility: undefined;
  };
}

export const StowagePlan = {
  type: 'object',
  apiName: 'StowagePlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'planId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StowagePlan',
  },
} satisfies StowagePlan & { internalDoNotUseMetadata: { rid: string } } as StowagePlan;
