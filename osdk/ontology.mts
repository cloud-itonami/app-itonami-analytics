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
  description: "Common governed interface for cloud-itonami/app-itonami-analytics under ADR-2608130100 and ADR-0093.",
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

export const objObservationRecord = defineObject({
  apiName: "ObservationRecord",
  displayName: "Observation Record",
  pluralDisplayName: "Observation Records",
  description: "A single observation emitted by the analytics pipeline, such as a coverage gap, duplicate detection, or metrics conflation finding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationKind: str(),
    severity: str(),
    isResolved: bool(),
    emittedAt: ts(),
    subjectKey: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceLineage = defineObject({
  apiName: "EvidenceLineage",
  displayName: "Evidence Lineage",
  pluralDisplayName: "Evidence Lineages",
  description: "Provenance chain linking an observation back to its source data, measurement method, and any prior observations it supersedes or corroborates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDataset: str(),
    methodVersion: str(),
    provenanceDiversityScore: dbl(),
    isImmutable: bool(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementWindow = defineObject({
  apiName: "MeasurementWindow",
  displayName: "Measurement Window",
  pluralDisplayName: "Measurement Windows",
  description: "A time-bounded window used by the analytics pipeline to scope observations, with containment and refresh semantics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    windowStart: ts(),
    windowEnd: ts(),
    isRefreshed: bool(),
    refreshCount: int(),
    windowLabel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignalCurrency = defineObject({
  apiName: "SignalCurrency",
  displayName: "Signal Currency",
  pluralDisplayName: "Signal Currencys",
  description: "Tracks the freshness and staleness of analytics signals, flagging observations that may no longer reflect current state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalKey: str(),
    lastSeenAt: ts(),
    stalenessRatio: dbl(),
    isStale: bool(),
    currencyScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationConflict = defineObject({
  apiName: "ObservationConflict",
  displayName: "Observation Conflict",
  pluralDisplayName: "Observation Conflicts",
  description: "A detected conflict between two or more observations that disagree on the same subject or metric, requiring resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conflictType: str(),
    affectedObservationCount: int(),
    isResolved: bool(),
    detectedAt: ts(),
    resolutionNote: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetractionRecord = defineObject({
  apiName: "RetractionRecord",
  displayName: "Retraction Record",
  pluralDisplayName: "Retraction Records",
  description: "A record of a retracted observation, preserving the original finding while marking it as withdrawn from active analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    retractedObservationId: str(),
    retractionReason: str(),
    retractedAt: ts(),
    isPermanent: bool(),
    impactScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservationHasEvidence = defineLink({
  apiName: "observationHasEvidence",
  one: {
    object: objObservationRecord,
    metadata: {
      apiName: "evidenceLineages",
      displayName: "evidenceLineages",
      pluralDisplayName: "evidenceLineages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceLineage,
    metadata: {
      apiName: "sourceObservation",
      displayName: "sourceObservation",
      pluralDisplayName: "sourceObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceScopedToWindow = defineLink({
  apiName: "evidenceScopedToWindow",
  one: {
    object: objEvidenceLineage,
    metadata: {
      apiName: "scopedWindows",
      displayName: "scopedWindows",
      pluralDisplayName: "scopedWindows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementWindow,
    metadata: {
      apiName: "evidenceEntry",
      displayName: "evidenceEntry",
      pluralDisplayName: "evidenceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationTrackedBySignal = defineLink({
  apiName: "observationTrackedBySignal",
  one: {
    object: objObservationRecord,
    metadata: {
      apiName: "signalCurrencies",
      displayName: "signalCurrencies",
      pluralDisplayName: "signalCurrencies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSignalCurrency,
    metadata: {
      apiName: "trackedObservation",
      displayName: "trackedObservation",
      pluralDisplayName: "trackedObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConflictInvolvesObservation = defineLink({
  apiName: "conflictInvolvesObservation",
  one: {
    object: objObservationConflict,
    metadata: {
      apiName: "involvedObservations",
      displayName: "involvedObservations",
      pluralDisplayName: "involvedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "conflictRecord",
      displayName: "conflictRecord",
      pluralDisplayName: "conflictRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRetractionTargetsObservation = defineLink({
  apiName: "retractionTargetsObservation",
  one: {
    object: objRetractionRecord,
    metadata: {
      apiName: "retractedObservations",
      displayName: "retractedObservations",
      pluralDisplayName: "retractedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "retractionRecord",
      displayName: "retractionRecord",
      pluralDisplayName: "retractionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEmitObservation = defineCreateObjectAction({
  objectType: objObservationRecord,
  apiName: "emit-observation",
  displayName: "Emit Observation",
  description: "Creates a new observation record in the analytics pipeline, assigning a severity and subject key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationKind: reqStr(),
    severity: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveObservationConflict = defineCreateObjectAction({
  objectType: objObservationConflict,
  apiName: "resolve-observation-conflict",
  displayName: "Resolve Observation Conflict",
  description: "Marks a detected conflict as resolved and records the resolution note.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conflictType: reqStr(),
    affectedObservationCount: reqInt(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshMeasurementWindow = defineCreateObjectAction({
  objectType: objMeasurementWindow,
  apiName: "refresh-measurement-window",
  displayName: "Refresh Measurement Window",
  description: "Extends or resets a measurement window, incrementing the refresh count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    windowStart: reqTs(),
    windowEnd: reqTs(),
    isRefreshed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetractObservation = defineCreateObjectAction({
  objectType: objRetractionRecord,
  apiName: "retract-observation",
  displayName: "Retract Observation",
  description: "Creates a retraction record for an existing observation, preserving the original finding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    retractedObservationId: reqStr(),
    retractionReason: reqStr(),
    retractedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSignalStaleness = defineCreateObjectAction({
  objectType: objSignalCurrency,
  apiName: "flag-signal-staleness",
  displayName: "Flag Signal Staleness",
  description: "Updates the staleness ratio and currency score for a tracked signal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalKey: reqStr(),
    lastSeenAt: reqTs(),
    stalenessRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
