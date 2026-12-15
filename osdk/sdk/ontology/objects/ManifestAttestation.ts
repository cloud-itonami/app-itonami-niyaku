import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StowagePlan } from './StowagePlan.js';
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

export namespace ManifestAttestation {
  export type PropertyKeys =
    | 'attestationId'
    | 'attestedAt'
    | 'createdAt'
    | 'didIdentifier'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'manifestId'
    | 'planId'
    | 'signatureAlgorithm'
    | 'updatedAt'
    | 'validationDigest'
    | 'verified';

  export interface Links {
    readonly attestedPlan: $SingleLinkAccessor<StowagePlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AttestedAt'
     */
    readonly attestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidIdentifier'
     */
    readonly didIdentifier: $PropType['string'] | undefined;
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
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureAlgorithm'
     */
    readonly signatureAlgorithm: $PropType['string'] | undefined;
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
     *   display name: 'Verified'
     */
    readonly verified: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ManifestAttestation, ManifestAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManifestAttestation.Props = keyof ManifestAttestation.Props,
  > = $Osdk.Instance<ManifestAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManifestAttestation.Props = keyof ManifestAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManifestAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManifestAttestation';
  primaryKeyApiName: 'attestationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManifestAttestation.ObjectSet;
    props: ManifestAttestation.Props;
    linksType: ManifestAttestation.Links;
    strictProps: ManifestAttestation.StrictProps;
    requiredProps: 'attestationId';
    apiName: 'ManifestAttestation';
    description: 'A cryptographic attestation record verifying the accuracy and completeness of a cargo manifest.';
    displayName: 'Manifest Attestation';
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
      attestedPlan: $ObjectMetadata.Link<StowagePlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'attestationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttestedAt'
       */
      attestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidIdentifier'
       */
      didIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureAlgorithm'
       */
      signatureAlgorithm: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Verified'
       */
      verified: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.ManifestAttestation';
    status: 'ACTIVE';
    titleProperty: 'attestationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManifestAttestation = {
  type: 'object',
  apiName: 'ManifestAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'attestationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManifestAttestation',
  },
} satisfies ManifestAttestation & { internalDoNotUseMetadata: { rid: string } } as ManifestAttestation;
