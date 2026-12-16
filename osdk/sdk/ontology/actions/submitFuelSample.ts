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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catFinesResultPpm: {
      displayName: 'CatFinesResultPpm';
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
    isQualityPass: {
      displayName: 'IsQualityPass';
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
    sampleDate: {
      displayName: 'SampleDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sulphurResultPercent: {
      displayName: 'SulphurResultPercent';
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
    vanadiumResultPpm: {
      displayName: 'VanadiumResultPpm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records a laboratory fuel sample with sulphur, vanadium, and cat fines analysis results linked to a delivery.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catFinesResultPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualityPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sulphurResultPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vanadiumResultPpm: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a laboratory fuel sample with sulphur, vanadium, and cat fines analysis results linked to a delivery.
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
 * Records a laboratory fuel sample with sulphur, vanadium, and cat fines analysis results linked to a delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [catFinesResultPpm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualityPass]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} sampleDate
 * @param {ActionParam.PrimitiveType<"double">} sulphurResultPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} vanadiumResultPpm
 */
export interface submitFuelSample extends ActionDefinition<submitFuelSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitFuelSample';
    description: 'Records a laboratory fuel sample with sulphur, vanadium, and cat fines analysis results linked to a delivery.';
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
