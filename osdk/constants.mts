export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4223" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityswitchboardcallhandling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4223" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Switchboard & Call Handling" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 4223 ontology for telephone switchboard operations covering call routing, extension management, do-not-call enforcement, and governance of inbound/outbound call handling." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-switchboard-call-handling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CallRoutingRecord": "routingId",
  "RegisteredExtension": "extensionId",
  "DoNotCallEntry": "exclusionId",
  "SwitchboardOperator": "operatorId",
  "GovernanceDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "route-inbound-call": {
    "objectType": "CallRoutingRecord",
    "primaryKey": "routingId"
  },
  "place-outbound-call": {
    "objectType": "CallRoutingRecord",
    "primaryKey": "routingId"
  },
  "register-extension": {
    "objectType": "RegisteredExtension",
    "primaryKey": "extensionId"
  },
  "add-do-not-call": {
    "objectType": "DoNotCallEntry",
    "primaryKey": "exclusionId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
