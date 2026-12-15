import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitFuelSample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catFinesContentPpm: {
      displayName: 'CatFinesContentPpm';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleCode: {
      displayName: 'SampleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    samplingDate: {
      displayName: 'SamplingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sulphurContentPct: {
      displayName: 'SulphurContentPct';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    vanadiumContentPpm: {
      displayName: 'VanadiumContentPpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records a new fuel quality test sample with lab analysis results.
   */
  export interface Params {
    readonly catFinesContentPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sampleCode: ActionParam.PrimitiveType<'string'>;

    readonly samplingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sulphurContentPct: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vanadiumContentPpm?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new fuel quality test sample with lab analysis results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitFuelSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitFuelSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new fuel quality test sample with lab analysis results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [catFinesContentPpm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sampleCode
 * @param {ActionParam.PrimitiveType<"timestamp">} samplingDate
 * @param {ActionParam.PrimitiveType<"double">} sulphurContentPct
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [vanadiumContentPpm]
 */
export interface submitFuelSample extends ActionDefinition<submitFuelSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitFuelSample';
    description: 'Records a new fuel quality test sample with lab analysis results.';
    displayName: 'Submit Fuel Sample';
    modifiedEntities: {
      FuelSample: {
        created: true;
        modified: false;
      };
    };
    parameters: submitFuelSample.ParamsDefinition;
    rid: 'ri.action.submit-fuel-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-fuel-sample';

    signatures: submitFuelSample.Signatures;
  };
  apiName: 'submitFuelSample';
  type: 'action';
  unsanitizedApiName: 'submit-fuel-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitFuelSample: submitFuelSample = {
  apiName: 'submitFuelSample',
  type: 'action',
  unsanitizedApiName: 'submit-fuel-sample',
  osdkMetadata: $osdkMetadata,
};
