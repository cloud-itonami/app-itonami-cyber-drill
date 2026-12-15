import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scoreDecisionBranch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionDescription: {
      displayName: 'ActionDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    branchId: {
      displayName: 'BranchId';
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
    isGoodChoice: {
      displayName: 'IsGoodChoice';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    score: {
      displayName: 'Score';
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
  };

  /**
   * Evaluate a decision branch against a regulatory framework and assign a quality score.
   */
  export interface Params {
    readonly actionDescription: ActionParam.PrimitiveType<'string'>;

    readonly branchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGoodChoice?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly score: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate a decision branch against a regulatory framework and assign a quality score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scoreDecisionBranch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scoreDecisionBranch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate a decision branch against a regulatory framework and assign a quality score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionDescription
 * @param {ActionParam.PrimitiveType<"string">} branchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGoodChoice]
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"double">} score
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scoreDecisionBranch extends ActionDefinition<scoreDecisionBranch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scoreDecisionBranch';
    description: 'Evaluate a decision branch against a regulatory framework and assign a quality score.';
    displayName: 'Score Decision Branch';
    modifiedEntities: {
      DecisionBranch: {
        created: true;
        modified: false;
      };
    };
    parameters: scoreDecisionBranch.ParamsDefinition;
    rid: 'ri.action.score-decision-branch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'score-decision-branch';

    signatures: scoreDecisionBranch.Signatures;
  };
  apiName: 'scoreDecisionBranch';
  type: 'action';
  unsanitizedApiName: 'score-decision-branch';
  osdkMetadata: typeof $osdkMetadata;
}

export const scoreDecisionBranch: scoreDecisionBranch = {
  apiName: 'scoreDecisionBranch',
  type: 'action',
  unsanitizedApiName: 'score-decision-branch',
  osdkMetadata: $osdkMetadata,
};
