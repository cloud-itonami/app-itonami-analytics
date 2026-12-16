import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveObservationConflict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conflictingObservationA: {
      displayName: 'ConflictingObservationA';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conflictingObservationB: {
      displayName: 'ConflictingObservationB';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conflictType: {
      displayName: 'ConflictType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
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
    isResolved: {
      displayName: 'IsResolved';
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
    resolutionDigest: {
      displayName: 'ResolutionDigest';
      multiplicity: false;
      nullable: true;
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
   * Marks an ObservationConflict as resolved by selecting a winning observation, computing the resolutionDigest, and setting isResolved to true.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly conflictingObservationA: ActionParam.PrimitiveType<'string'>;

    readonly conflictingObservationB: ActionParam.PrimitiveType<'string'>;

    readonly conflictType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolutionDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an ObservationConflict as resolved by selecting a winning observation, computing the resolutionDigest, and setting isResolved to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveObservationConflict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveObservationConflict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an ObservationConflict as resolved by selecting a winning observation, computing the resolutionDigest, and setting isResolved to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} conflictingObservationA
 * @param {ActionParam.PrimitiveType<"string">} conflictingObservationB
 * @param {ActionParam.PrimitiveType<"string">} conflictType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [resolutionDigest]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveObservationConflict extends ActionDefinition<resolveObservationConflict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveObservationConflict';
    description: 'Marks an ObservationConflict as resolved by selecting a winning observation, computing the resolutionDigest, and setting isResolved to true.';
    displayName: 'Resolve Observation Conflict';
    modifiedEntities: {
      ObservationConflict: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveObservationConflict.ParamsDefinition;
    rid: 'ri.action.resolve-observation-conflict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-observation-conflict';

    signatures: resolveObservationConflict.Signatures;
  };
  apiName: 'resolveObservationConflict';
  type: 'action';
  unsanitizedApiName: 'resolve-observation-conflict';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveObservationConflict: resolveObservationConflict = {
  apiName: 'resolveObservationConflict',
  type: 'action',
  unsanitizedApiName: 'resolve-observation-conflict',
  osdkMetadata: $osdkMetadata,
};
