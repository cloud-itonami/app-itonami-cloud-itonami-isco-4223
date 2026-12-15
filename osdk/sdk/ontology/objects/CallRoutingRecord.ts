import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegisteredExtension } from './RegisteredExtension.js';
import type { DoNotCallEntry } from './DoNotCallEntry.js';
import type { SwitchboardOperator } from './SwitchboardOperator.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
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

export namespace CallRoutingRecord {
  export type PropertyKeys =
    | 'callDirection'
    | 'callDurationSeconds'
    | 'callTimestamp'
    | 'createdAt'
    | 'destinationExtension'
    | 'disposition'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'originatingNumber'
    | 'routingId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly excludedCalls: DoNotCallEntry.ObjectSet;
    readonly governedRoutings: GovernanceDecision.ObjectSet;
    readonly handledCalls: SwitchboardOperator.ObjectSet;
    readonly routedCalls: RegisteredExtension.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CallDirection'
     */
    readonly callDirection: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CallDurationSeconds'
     */
    readonly callDurationSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CallTimestamp'
     */
    readonly callTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationExtension'
     */
    readonly destinationExtension: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Disposition'
     */
    readonly disposition: $PropType['string'] | undefined;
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
     *   display name: 'OriginatingNumber'
     */
    readonly originatingNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoutingId'
     */
    readonly routingId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<CallRoutingRecord, CallRoutingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CallRoutingRecord.Props = keyof CallRoutingRecord.Props,
  > = $Osdk.Instance<CallRoutingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CallRoutingRecord.Props = keyof CallRoutingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CallRoutingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CallRoutingRecord';
  primaryKeyApiName: 'routingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CallRoutingRecord.ObjectSet;
    props: CallRoutingRecord.Props;
    linksType: CallRoutingRecord.Links;
    strictProps: CallRoutingRecord.StrictProps;
    requiredProps: 'routingId';
    apiName: 'CallRoutingRecord';
    description: 'An inbound or outbound call event processed by the switchboard, carrying routing metadata and disposition.';
    displayName: 'Call Routing Record';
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
      excludedCalls: $ObjectMetadata.Link<DoNotCallEntry, true>;
      governedRoutings: $ObjectMetadata.Link<GovernanceDecision, true>;
      handledCalls: $ObjectMetadata.Link<SwitchboardOperator, true>;
      routedCalls: $ObjectMetadata.Link<RegisteredExtension, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'routingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CallDirection'
       */
      callDirection: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CallDurationSeconds'
       */
      callDurationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CallTimestamp'
       */
      callTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationExtension'
       */
      destinationExtension: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Disposition'
       */
      disposition: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OriginatingNumber'
       */
      originatingNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoutingId'
       */
      routingId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.CallRoutingRecord';
    status: 'ACTIVE';
    titleProperty: 'routingId';
    type: 'object';
    visibility: undefined;
  };
}

export const CallRoutingRecord = {
  type: 'object',
  apiName: 'CallRoutingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'routingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CallRoutingRecord',
  },
} satisfies CallRoutingRecord & { internalDoNotUseMetadata: { rid: string } } as CallRoutingRecord;
