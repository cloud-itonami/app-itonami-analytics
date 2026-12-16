import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshMeasurementWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    containmentStatus: {
      displayName: 'ContainmentStatus';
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
    isRefreshed: {
      displayName: 'IsRefreshed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRefreshedAt: {
      displayName: 'LastRefreshedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    refreshCount: {
      displayName: 'RefreshCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    windowEnd: {
      displayName: 'WindowEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    windowStart: {
      displayName: 'WindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Extends the windowEnd of a MeasurementWindow, increments refreshCount, updates lastRefreshedAt, and re-evaluates containmentStatus for all contained observations.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly containmentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRefreshed: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRefreshedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly refreshCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windowEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly windowStart: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extends the windowEnd of a MeasurementWindow, increments refreshCount, updates lastRefreshedAt, and re-evaluates containmentStatus for all contained observations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshMeasurementWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshMeasurementWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extends the windowEnd of a MeasurementWindow, increments refreshCount, updates lastRefreshedAt, and re-evaluates containmentStatus for all contained observations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [containmentStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRefreshed
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRefreshedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [refreshCount]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} windowEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} windowStart
 */
export interface refreshMeasurementWindow extends ActionDefinition<refreshMeasurementWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshMeasurementWindow';
    description: 'Extends the windowEnd of a MeasurementWindow, increments refreshCount, updates lastRefreshedAt, and re-evaluates containmentStatus for all contained observations.';
    displayName: 'Refresh Measurement Window';
    modifiedEntities: {
      MeasurementWindow: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshMeasurementWindow.ParamsDefinition;
    rid: 'ri.action.refresh-measurement-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-measurement-window';

    signatures: refreshMeasurementWindow.Signatures;
  };
  apiName: 'refreshMeasurementWindow';
  type: 'action';
  unsanitizedApiName: 'refresh-measurement-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshMeasurementWindow: refreshMeasurementWindow = {
  apiName: 'refreshMeasurementWindow',
  type: 'action',
  unsanitizedApiName: 'refresh-measurement-window',
  osdkMetadata: $osdkMetadata,
};
