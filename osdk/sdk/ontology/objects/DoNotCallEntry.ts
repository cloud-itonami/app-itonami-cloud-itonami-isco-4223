import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CallRoutingRecord } from './CallRoutingRecord.js';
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

export namespace DoNotCallEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveTimestamp'
    | 'egressPermitted'
    | 'excludedNumber'
    | 'exclusionId'
    | 'executionMode'
    | 'expiryTimestamp'
    | 'governanceStatus'
    | 'isActive'
    | 'reasonCode'
    | 'routingId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly exclusionEntries: $SingleLinkAccessor<CallRoutingRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveTimestamp'
     */
    readonly effectiveTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExcludedNumber'
     */
    readonly excludedNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExclusionId'
     */
    readonly exclusionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryTimestamp'
     */
    readonly expiryTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReasonCode'
     */
    readonly reasonCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoutingId'
     */
    readonly routingId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DoNotCallEntry, DoNotCallEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DoNotCallEntry.Props = keyof DoNotCallEntry.Props,
  > = $Osdk.Instance<DoNotCallEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DoNotCallEntry.Props = keyof DoNotCallEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DoNotCallEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DoNotCallEntry';
  primaryKeyApiName: 'exclusionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DoNotCallEntry.ObjectSet;
    props: DoNotCallEntry.Props;
    linksType: DoNotCallEntry.Links;
    strictProps: DoNotCallEntry.StrictProps;
    requiredProps: 'exclusionId';
    apiName: 'DoNotCallEntry';
    description: 'A registered exclusion preventing outbound calls to a specific number.';
    displayName: 'Do-Not-Call Entry';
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
      exclusionEntries: $ObjectMetadata.Link<CallRoutingRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'exclusionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveTimestamp'
       */
      effectiveTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExcludedNumber'
       */
      excludedNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExclusionId'
       */
      exclusionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryTimestamp'
       */
      expiryTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReasonCode'
       */
      reasonCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoutingId'
       */
      routingId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DoNotCallEntry';
    status: 'ACTIVE';
    titleProperty: 'exclusionId';
    type: 'object';
    visibility: undefined;
  };
}

export const DoNotCallEntry = {
  type: 'object',
  apiName: 'DoNotCallEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'exclusionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DoNotCallEntry',
  },
} satisfies DoNotCallEntry & { internalDoNotUseMetadata: { rid: string } } as DoNotCallEntry;
