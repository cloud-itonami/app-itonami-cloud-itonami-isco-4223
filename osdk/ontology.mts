import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4223 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCallRoutingRecord = defineObject({
  apiName: "CallRoutingRecord",
  displayName: "Call Routing Record",
  pluralDisplayName: "Call Routing Records",
  description: "An inbound or outbound call event processed by the switchboard, carrying routing metadata and disposition.",
  primaryKeyPropertyApiName: "routingId",
  titlePropertyApiName: "routingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routingId: str(),
    callDirection: str(),
    originatingNumber: str(),
    destinationExtension: str(),
    callTimestamp: ts(),
    disposition: str(),
    callDurationSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegisteredExtension = defineObject({
  apiName: "RegisteredExtension",
  displayName: "Registered Extension",
  pluralDisplayName: "Registered Extensions",
  description: "A phone extension registered in the switchboard directory, eligible to receive inbound calls.",
  primaryKeyPropertyApiName: "extensionId",
  titlePropertyApiName: "extensionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    extensionId: str(),
    extensionNumber: str(),
    displayName: str(),
    isActive: bool(),
    registrationTimestamp: ts(),
    priorityLevel: int(),
    routingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDoNotCallEntry = defineObject({
  apiName: "DoNotCallEntry",
  displayName: "Do-Not-Call Entry",
  pluralDisplayName: "Do-Not-Call Entrys",
  description: "A registered exclusion preventing outbound calls to a specific number.",
  primaryKeyPropertyApiName: "exclusionId",
  titlePropertyApiName: "exclusionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    exclusionId: str(),
    excludedNumber: str(),
    reasonCode: str(),
    effectiveTimestamp: ts(),
    expiryTimestamp: ts(),
    isActive: bool(),
    routingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSwitchboardOperator = defineObject({
  apiName: "SwitchboardOperator",
  displayName: "Switchboard Operator",
  pluralDisplayName: "Switchboard Operators",
  description: "A human operator assigned to handle calls on the switchboard, with shift and certification metadata.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    certificationLevel: int(),
    isOnDuty: bool(),
    routingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the switchboard governor, approving or holding a call routing action.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    governorTimestamp: ts(),
    invariantViolations: int(),
    humanApprovalRequired: bool(),
    confidenceScore: dbl(),
    routingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable ledger entry recording a switchboard action for compliance and traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    ledgerTimestamp: ts(),
    hashChain: str(),
    isImmutable: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRoutesToExtension = defineLink({
  apiName: "routesToExtension",
  one: {
    object: objCallRoutingRecord,
    metadata: {
      apiName: "routedCalls",
      displayName: "routedCalls",
      pluralDisplayName: "routedCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegisteredExtension,
    metadata: {
      apiName: "routingRecords",
      displayName: "routingRecords",
      pluralDisplayName: "routingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routingId",
});

export const linkExcludesOutboundNumber = defineLink({
  apiName: "excludesOutboundNumber",
  one: {
    object: objCallRoutingRecord,
    metadata: {
      apiName: "excludedCalls",
      displayName: "excludedCalls",
      pluralDisplayName: "excludedCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDoNotCallEntry,
    metadata: {
      apiName: "exclusionEntries",
      displayName: "exclusionEntries",
      pluralDisplayName: "exclusionEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routingId",
});

export const linkHandledByOperator = defineLink({
  apiName: "handledByOperator",
  one: {
    object: objCallRoutingRecord,
    metadata: {
      apiName: "handledCalls",
      displayName: "handledCalls",
      pluralDisplayName: "handledCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSwitchboardOperator,
    metadata: {
      apiName: "operatorAssignments",
      displayName: "operatorAssignments",
      pluralDisplayName: "operatorAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routingId",
});

export const linkGovernedDecision = defineLink({
  apiName: "governedDecision",
  one: {
    object: objCallRoutingRecord,
    metadata: {
      apiName: "governedRoutings",
      displayName: "governedRoutings",
      pluralDisplayName: "governedRoutings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "decisionRecords",
      displayName: "decisionRecords",
      pluralDisplayName: "decisionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routingId",
});

export const linkLoggedInLedger = defineLink({
  apiName: "loggedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionRouteInboundCall = defineCreateObjectAction({
  objectType: objCallRoutingRecord,
  apiName: "route-inbound-call",
  displayName: "Route Inbound Call",
  description: "Routes an inbound call to a registered extension, enforcing extension membership as a hard invariant.",
  status: "active",
  parameterConfiguration: {
    routingId: reqStr(),
    callDirection: reqStr(),
    originatingNumber: reqStr(),
    destinationExtension: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceOutboundCall = defineCreateObjectAction({
  objectType: objCallRoutingRecord,
  apiName: "place-outbound-call",
  displayName: "Place Outbound Call",
  description: "Initiates an outbound call, enforcing do-not-call exclusion as a hard invariant before dialing.",
  status: "active",
  parameterConfiguration: {
    routingId: reqStr(),
    callDirection: reqStr(),
    originatingNumber: reqStr(),
    destinationExtension: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterExtension = defineCreateObjectAction({
  objectType: objRegisteredExtension,
  apiName: "register-extension",
  displayName: "Register Extension",
  description: "Registers a new phone extension in the switchboard directory with priority and activation settings.",
  status: "active",
  parameterConfiguration: {
    extensionId: reqStr(),
    extensionNumber: reqStr(),
    displayName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddDoNotCall = defineCreateObjectAction({
  objectType: objDoNotCallEntry,
  apiName: "add-do-not-call",
  displayName: "Add Do-Not-Call Exclusion",
  description: "Adds a phone number to the do-not-call exclusion set with a reason code and effective date.",
  status: "active",
  parameterConfiguration: {
    exclusionId: reqStr(),
    excludedNumber: reqStr(),
    reasonCode: reqStr(),
    effectiveTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Approves a held governance decision for commit, satisfying the human-approval interrupt requirement.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    governorTimestamp: reqTs(),
    invariantViolations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry as immutable, computing the hash chain link for tamper-evidence.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    ledgerTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
