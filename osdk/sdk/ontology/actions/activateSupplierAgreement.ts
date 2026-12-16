import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSupplierAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreedVolumeMetricTons: {
      displayName: 'AgreedVolumeMetricTons';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractEnd: {
      displayName: 'ContractEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    contractStart: {
      displayName: 'ContractStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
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
    supplierName: {
      displayName: 'SupplierName';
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
   * Activates a supplier agreement, making it eligible for bunker fuel deliveries under the contracted terms.
   */
  export interface Params {
    readonly agreedVolumeMetricTons?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly contractStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a supplier agreement, making it eligible for bunker fuel deliveries under the contracted terms.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSupplierAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSupplierAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a supplier agreement, making it eligible for bunker fuel deliveries under the contracted terms.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [agreedVolumeMetricTons]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} contractEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} contractStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateSupplierAgreement extends ActionDefinition<activateSupplierAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSupplierAgreement';
    description: 'Activates a supplier agreement, making it eligible for bunker fuel deliveries under the contracted terms.';
    displayName: 'Activate Supplier Agreement';
    modifiedEntities: {
      SupplierAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSupplierAgreement.ParamsDefinition;
    rid: 'ri.action.activate-supplier-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-supplier-agreement';

    signatures: activateSupplierAgreement.Signatures;
  };
  apiName: 'activateSupplierAgreement';
  type: 'action';
  unsanitizedApiName: 'activate-supplier-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSupplierAgreement: activateSupplierAgreement = {
  apiName: 'activateSupplierAgreement',
  type: 'action',
  unsanitizedApiName: 'activate-supplier-agreement',
  osdkMetadata: $osdkMetadata,
};
