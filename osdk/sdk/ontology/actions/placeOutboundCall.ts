import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeOutboundCall {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    callDirection: {
      displayName: 'CallDirection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    callDurationSeconds: {
      displayName: 'CallDurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    callTimestamp: {
      displayName: 'CallTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationExtension: {
      displayName: 'DestinationExtension';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disposition: {
      displayName: 'Disposition';
      multiplicity: false;
      nullable: true;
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
    originatingNumber: {
      displayName: 'OriginatingNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routingId: {
      displayName: 'RoutingId';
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
   * Initiates an outbound call, enforcing do-not-call exclusion as a hard invariant before dialing.
   */
  export interface Params {
    readonly callDirection: ActionParam.PrimitiveType<'string'>;

    readonly callDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly callTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationExtension: ActionParam.PrimitiveType<'string'>;

    readonly disposition?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originatingNumber: ActionParam.PrimitiveType<'string'>;

    readonly routingId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates an outbound call, enforcing do-not-call exclusion as a hard invariant before dialing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeOutboundCall.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeOutboundCall.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates an outbound call, enforcing do-not-call exclusion as a hard invariant before dialing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} callDirection
 * @param {ActionParam.PrimitiveType<"integer">} [callDurationSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [callTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationExtension
 * @param {ActionParam.PrimitiveType<"string">} [disposition]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originatingNumber
 * @param {ActionParam.PrimitiveType<"string">} routingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeOutboundCall extends ActionDefinition<placeOutboundCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeOutboundCall';
    description: 'Initiates an outbound call, enforcing do-not-call exclusion as a hard invariant before dialing.';
    displayName: 'Place Outbound Call';
    modifiedEntities: {
      CallRoutingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: placeOutboundCall.ParamsDefinition;
    rid: 'ri.action.place-outbound-call';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-outbound-call';

    signatures: placeOutboundCall.Signatures;
  };
  apiName: 'placeOutboundCall';
  type: 'action';
  unsanitizedApiName: 'place-outbound-call';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeOutboundCall: placeOutboundCall = {
  apiName: 'placeOutboundCall',
  type: 'action',
  unsanitizedApiName: 'place-outbound-call',
  osdkMetadata: $osdkMetadata,
};
