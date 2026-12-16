import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createDrillScenario {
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
    difficultyLevel: {
      displayName: 'DifficultyLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    facilityType: {
      displayName: 'FacilityType';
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
    incidentType: {
      displayName: 'IncidentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    scenarioName: {
      displayName: 'ScenarioName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    terminalOutcomeCount: {
      displayName: 'TerminalOutcomeCount';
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
  };

  /**
   * Author a new OT cyber-incident drill scenario with initial metadata and node structure.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly difficultyLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentType: ActionParam.PrimitiveType<'string'>;

    readonly nodeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scenarioName: ActionParam.PrimitiveType<'string'>;

    readonly terminalOutcomeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Author a new OT cyber-incident drill scenario with initial metadata and node structure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createDrillScenario.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createDrillScenario.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Author a new OT cyber-incident drill scenario with initial metadata and node structure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [difficultyLevel]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentType
 * @param {ActionParam.PrimitiveType<"integer">} [nodeCount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} scenarioName
 * @param {ActionParam.PrimitiveType<"integer">} [terminalOutcomeCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createDrillScenario extends ActionDefinition<createDrillScenario.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createDrillScenario';
    description: 'Author a new OT cyber-incident drill scenario with initial metadata and node structure.';
    displayName: 'Create Drill Scenario';
    modifiedEntities: {
      DrillScenario: {
        created: true;
        modified: false;
      };
    };
    parameters: createDrillScenario.ParamsDefinition;
    rid: 'ri.action.create-drill-scenario';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-drill-scenario';

    signatures: createDrillScenario.Signatures;
  };
  apiName: 'createDrillScenario';
  type: 'action';
  unsanitizedApiName: 'create-drill-scenario';
  osdkMetadata: typeof $osdkMetadata;
}

export const createDrillScenario: createDrillScenario = {
  apiName: 'createDrillScenario',
  type: 'action',
  unsanitizedApiName: 'create-drill-scenario',
  osdkMetadata: $osdkMetadata,
};
