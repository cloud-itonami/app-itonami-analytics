<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-analytics — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-analytics-v1`
- **Display Name**: Analytics Observation Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `analyticsObservationGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `analyticsObservationGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ObservationRecord` (PK: `entityId`) — A single analytics observation emitted by the worker pipeline, covering attribution, coverage-gap, denominator, duplicate, missingness, method-drift, metrics-conflation, provenance
- `MeasurementWindow` (PK: `entityId`) — A time-bounded window used by the analytics pipeline for observation containment checks, window refresh cycles, and signal currency evaluation.
- `EvidenceLineage` (PK: `entityId`) — Provenance chain linking observations to their source evidence, supporting the evidence_lineage_observation and provenance_diversity kotoba modules.
- `SignalCurrency` (PK: `entityId`) — Tracks the freshness and staleness state of analytics signals, evaluated by the signal_currency_observation kotoba module.
- `RetractionRecord` (PK: `entityId`) — Formal retraction of an observation record, tracked by the retraction_observation kotoba module and the retractObservation action.
- `ObservationConflict` (PK: `entityId`) — Detected conflict between observation records, evaluated by the observation_conflict kotoba module and resolved via the resolveObservationConflict action.
