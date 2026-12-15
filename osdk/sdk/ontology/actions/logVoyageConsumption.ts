import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logVoyageConsumption {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    co2EmissionsTonnes: {
      displayName: 'Co2EmissionsTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    consumedMassKg: {
      displayName: 'ConsumedMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    fuelGrade: {
      displayName: 'FuelGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logDate: {
      displayName: 'LogDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    voyageId: {
      displayName: 'VoyageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records fuel consumed and CO₂ emissions for a vessel voyage.
   */
  export interface Params {
    readonly co2EmissionsTonnes: ActionParam.PrimitiveType<'double'>;

    readonly consumedMassKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records fuel consumed and CO₂ emissions for a vessel voyage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logVoyageConsumption.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logVoyageConsumption.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records fuel consumed and CO₂ emissions for a vessel voyage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} co2EmissionsTonnes
 * @param {ActionParam.PrimitiveType<"double">} consumedMassKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fuelGrade]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [logDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voyageId
 */
export interface logVoyageConsumption extends ActionDefinition<logVoyageConsumption.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logVoyageConsumption';
    description: 'Records fuel consumed and CO₂ emissions for a vessel voyage.';
    displayName: 'Log Voyage Consumption';
    modifiedEntities: {
      FuelConsumptionLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logVoyageConsumption.ParamsDefinition;
    rid: 'ri.action.log-voyage-consumption';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-voyage-consumption';

    signatures: logVoyageConsumption.Signatures;
  };
  apiName: 'logVoyageConsumption';
  type: 'action';
  unsanitizedApiName: 'log-voyage-consumption';
  osdkMetadata: typeof $osdkMetadata;
}

export const logVoyageConsumption: logVoyageConsumption = {
  apiName: 'logVoyageConsumption',
  type: 'action',
  unsanitizedApiName: 'log-voyage-consumption',
  osdkMetadata: $osdkMetadata,
};
