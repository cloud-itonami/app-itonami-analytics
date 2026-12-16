import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retractObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isFinal: {
      displayName: 'IsFinal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retractedAt: {
      displayName: 'RetractedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    retractedObservationId: {
      displayName: 'RetractedObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retractionReason: {
      displayName: 'RetractionReason';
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
   * Creates a RetractionRecord targeting an existing ObservationRecord, sets isRetracted on the source observation, and records the retractionReason and retractedAt timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retractedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly retractedObservationId: ActionParam.PrimitiveType<'string'>;

    readonly retractionReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a RetractionRecord targeting an existing ObservationRecord, sets isRetracted on the source observation, and records the retractionReason and retractedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retractObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retractObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a RetractionRecord targeting an existing ObservationRecord, sets isRetracted on the source observation, and records the retractionReason and retractedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinal]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} retractedAt
 * @param {ActionParam.PrimitiveType<"string">} retractedObservationId
 * @param {ActionParam.PrimitiveType<"string">} retractionReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retractObservation extends ActionDefinition<retractObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retractObservation';
    description: 'Creates a RetractionRecord targeting an existing ObservationRecord, sets isRetracted on the source observation, and records the retractionReason and retractedAt timestamp.';
    displayName: 'Retract Observation';
    modifiedEntities: {
      RetractionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: retractObservation.ParamsDefinition;
    rid: 'ri.action.retract-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retract-observation';

    signatures: retractObservation.Signatures;
  };
  apiName: 'retractObservation';
  type: 'action';
  unsanitizedApiName: 'retract-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const retractObservation: retractObservation = {
  apiName: 'retractObservation',
  type: 'action',
  unsanitizedApiName: 'retract-observation',
  osdkMetadata: $osdkMetadata,
};
