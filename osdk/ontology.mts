import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objObservationRecord = defineObject({
  apiName: "ObservationRecord",
  displayName: "Observation Record",
  pluralDisplayName: "Observation Records",
  description: "A single analytics observation emitted by the worker pipeline, covering attribution, coverage-gap, denominator, duplicate, missingness, method-drift, metrics-conflation, provenance",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationType: str(),
    emittedAt: ts(),
    severity: str(),
    isRetracted: bool(),
    impactScore: dbl(),
    coMeasurementId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementWindow = defineObject({
  apiName: "MeasurementWindow",
  displayName: "Measurement Window",
  pluralDisplayName: "Measurement Windows",
  description: "A time-bounded window used by the analytics pipeline for observation containment checks, window refresh cycles, and signal currency evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    windowStart: ts(),
    windowEnd: ts(),
    isRefreshed: bool(),
    refreshCount: int(),
    lastRefreshedAt: ts(),
    containmentStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceLineage = defineObject({
  apiName: "EvidenceLineage",
  displayName: "Evidence Lineage",
  pluralDisplayName: "Evidence Lineages",
  description: "Provenance chain linking observations to their source evidence, supporting the evidence_lineage_observation and provenance_diversity kotoba modules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceSystem: str(),
    sourceTimestamp: ts(),
    provenanceDiversityScore: dbl(),
    isImmutable: bool(),
    chainDepth: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignalCurrency = defineObject({
  apiName: "SignalCurrency",
  displayName: "Signal Currency",
  pluralDisplayName: "Signal Currencys",
  description: "Tracks the freshness and staleness state of analytics signals, evaluated by the signal_currency_observation kotoba module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    lastSeenAt: ts(),
    stalenessThreshold: int(),
    isStale: bool(),
    currencyScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetractionRecord = defineObject({
  apiName: "RetractionRecord",
  displayName: "Retraction Record",
  pluralDisplayName: "Retraction Records",
  description: "Formal retraction of an observation record, tracked by the retraction_observation kotoba module and the retractObservation action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    retractedObservationId: str(),
    retractedAt: ts(),
    retractionReason: str(),
    isFinal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationConflict = defineObject({
  apiName: "ObservationConflict",
  displayName: "Observation Conflict",
  pluralDisplayName: "Observation Conflicts",
  description: "Detected conflict between observation records, evaluated by the observation_conflict kotoba module and resolved via the resolveObservationConflict action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conflictingObservationA: str(),
    conflictingObservationB: str(),
    conflictType: str(),
    detectedAt: ts(),
    isResolved: bool(),
    resolutionDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservationHasEvidenceLineage = defineLink({
  apiName: "observationHasEvidenceLineage",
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

export const linkMeasurementWindowContainsObservation = defineLink({
  apiName: "measurementWindowContainsObservation",
  one: {
    object: objMeasurementWindow,
    metadata: {
      apiName: "containedObservations",
      displayName: "containedObservations",
      pluralDisplayName: "containedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "containingWindow",
      displayName: "containingWindow",
      pluralDisplayName: "containingWindow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSignalCurrencyTracksObservation = defineLink({
  apiName: "signalCurrencyTracksObservation",
  one: {
    object: objSignalCurrency,
    metadata: {
      apiName: "trackedObservations",
      displayName: "trackedObservations",
      pluralDisplayName: "trackedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "currencySignal",
      displayName: "currencySignal",
      pluralDisplayName: "currencySignal",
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
      apiName: "retractionSource",
      displayName: "retractionSource",
      pluralDisplayName: "retractionSource",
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
      apiName: "conflictSubject",
      displayName: "conflictSubject",
      pluralDisplayName: "conflictSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "analyticsObservationGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "analyticsObservationGovernanceGovernedRecords",
      displayName: "analyticsObservationGovernanceGovernedRecords",
      pluralDisplayName: "analyticsObservationGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "analyticsObservationGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "analyticsObservationGovernanceDomainItems",
      displayName: "analyticsObservationGovernanceDomainItems",
      pluralDisplayName: "analyticsObservationGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEmitObservation = defineCreateObjectAction({
  objectType: objObservationRecord,
  apiName: "emit-observation",
  displayName: "Emit Observation",
  description: "Creates a new ObservationRecord from the analytics worker pipeline, computing the validationDigest and setting the initial executionMode based on the governed admission policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationType: reqStr(),
    emittedAt: reqTs(),
    severity: reqStr(),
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
  description: "Evaluates the stalenessThreshold against lastSeenAt and sets isStale to true when the signal has exceeded its freshness window, triggering downstream alerting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    lastSeenAt: reqTs(),
    stalenessThreshold: reqInt(),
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
  description: "Extends the windowEnd of a MeasurementWindow, increments refreshCount, updates lastRefreshedAt, and re-evaluates containmentStatus for all contained observations.",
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

export const actionResolveObservationConflict = defineCreateObjectAction({
  objectType: objObservationConflict,
  apiName: "resolve-observation-conflict",
  displayName: "Resolve Observation Conflict",
  description: "Marks an ObservationConflict as resolved by selecting a winning observation, computing the resolutionDigest, and setting isResolved to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conflictingObservationA: reqStr(),
    conflictingObservationB: reqStr(),
    conflictType: reqStr(),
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
  description: "Creates a RetractionRecord targeting an existing ObservationRecord, sets isRetracted on the source observation, and records the retractionReason and retractedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    retractedObservationId: reqStr(),
    retractedAt: reqTs(),
    retractionReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
