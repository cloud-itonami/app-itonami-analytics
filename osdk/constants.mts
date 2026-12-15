export const REPO_FULL_NAME = "cloud-itonami/app-itonami-analytics" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-analytics-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.analyticsobservationregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAnalytics" as const;
export const ONTOLOGY_DISPLAY_NAME = "Analytics Observation Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the analytics appview's observation pipeline, covering observation records, evidence lineage, measurement windows, and signal currency tracking across the Itonami analytics platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/analytics-observation-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ObservationRecord": "entityId",
  "EvidenceLineage": "entityId",
  "MeasurementWindow": "entityId",
  "SignalCurrency": "entityId",
  "ObservationConflict": "entityId",
  "RetractionRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "emit-observation": {
    "objectType": "ObservationRecord",
    "primaryKey": "entityId"
  },
  "resolve-observation-conflict": {
    "objectType": "ObservationConflict",
    "primaryKey": "entityId"
  },
  "refresh-measurement-window": {
    "objectType": "MeasurementWindow",
    "primaryKey": "entityId"
  },
  "retract-observation": {
    "objectType": "RetractionRecord",
    "primaryKey": "entityId"
  },
  "flag-signal-staleness": {
    "objectType": "SignalCurrency",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
