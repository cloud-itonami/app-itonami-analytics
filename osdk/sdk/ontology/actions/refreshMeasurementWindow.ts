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
    refreshCount: {
      displayName: 'RefreshCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    windowLabel: {
      displayName: 'WindowLabel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    windowStart: {
      displayName: 'WindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Extends or resets a measurement window, incrementing the refresh count.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRefreshed: ActionParam.PrimitiveType<'boolean'>;

    readonly refreshCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windowEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly windowLabel?: ActionParam.PrimitiveType<'string'> | null;

    readonly windowStart: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extends or resets a measurement window, incrementing the refresh count.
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
 * Extends or resets a measurement window, incrementing the refresh count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRefreshed
 * @param {ActionParam.PrimitiveType<"integer">} [refreshCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} windowEnd
 * @param {ActionParam.PrimitiveType<"string">} [windowLabel]
 * @param {ActionParam.PrimitiveType<"timestamp">} windowStart
 */
export interface refreshMeasurementWindow extends ActionDefinition<refreshMeasurementWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshMeasurementWindow';
    description: 'Extends or resets a measurement window, incrementing the refresh count.';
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
