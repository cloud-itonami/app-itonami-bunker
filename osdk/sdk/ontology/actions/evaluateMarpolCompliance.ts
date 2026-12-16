import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateMarpolCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredSulphurPercent: {
      displayName: 'MeasuredSulphurPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    sulphurLimitPercent: {
      displayName: 'SulphurLimitPercent';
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
    violationSeverity: {
      displayName: 'ViolationSeverity';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Assesses a vessel's fuel samples against MARPOL Annex VI sulphur limits (0.50% general waters, 0.10% ECA) and records compliance status.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredSulphurPercent: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sulphurLimitPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationSeverity?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assesses a vessel's fuel samples against MARPOL Annex VI sulphur limits (0.50% general waters, 0.10% ECA) and records compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateMarpolCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateMarpolCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assesses a vessel's fuel samples against MARPOL Annex VI sulphur limits (0.50% general waters, 0.10% ECA) and records compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"double">} measuredSulphurPercent
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} sulphurLimitPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [violationSeverity]
 */
export interface evaluateMarpolCompliance extends ActionDefinition<evaluateMarpolCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateMarpolCompliance';
    description: "Assesses a vessel's fuel samples against MARPOL Annex VI sulphur limits (0.50% general waters, 0.10% ECA) and records compliance status.";
    displayName: 'Evaluate MARPOL Compliance';
    modifiedEntities: {
      MarpolComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateMarpolCompliance.ParamsDefinition;
    rid: 'ri.action.evaluate-marpol-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-marpol-compliance';

    signatures: evaluateMarpolCompliance.Signatures;
  };
  apiName: 'evaluateMarpolCompliance';
  type: 'action';
  unsanitizedApiName: 'evaluate-marpol-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateMarpolCompliance: evaluateMarpolCompliance = {
  apiName: 'evaluateMarpolCompliance',
  type: 'action',
  unsanitizedApiName: 'evaluate-marpol-compliance',
  osdkMetadata: $osdkMetadata,
};
