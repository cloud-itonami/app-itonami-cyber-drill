import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cyber-drill under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDrillScenario = defineObject({
  apiName: "DrillScenario",
  displayName: "Drill Scenario",
  pluralDisplayName: "Drill Scenarios",
  description: "A complete OT incident-response training scenario containing a decision tree of branching nodes and terminal outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenarioId: str(),
    title: str(),
    facilityType: str(),
    nodeCount: int(),
    terminalCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecisionNode = defineObject({
  apiName: "DecisionNode",
  displayName: "Decision Node",
  pluralDisplayName: "Decision Nodes",
  description: "A single branching point in a drill scenario where the trainee must choose an incident-response action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    prompt: str(),
    timeLimitSeconds: int(),
    isTerminal: bool(),
    outcomeLabel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFramework = defineObject({
  apiName: "RegulatoryFramework",
  displayName: "Regulatory Framework",
  pluralDisplayName: "Regulatory Frameworks",
  description: "An OT cybersecurity standard or guideline used to score decision quality (NIST CSF 2.0, IEC 62443-3-3, METI, IPA J-CSIP).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameworkCode: str(),
    frameworkName: str(),
    issuingBody: str(),
    version: str(),
    isApplicable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecisionBranch = defineObject({
  apiName: "DecisionBranch",
  displayName: "Decision Branch",
  pluralDisplayName: "Decision Branchs",
  description: "A specific choice available at a decision node, linked to a regulatory framework and scored for quality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    branchId: str(),
    actionDescription: str(),
    score: dbl(),
    isGoodChoice: bool(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTraineeSession = defineObject({
  apiName: "TraineeSession",
  displayName: "Trainee Session",
  pluralDisplayName: "Trainee Sessions",
  description: "A single training session where a trainee works through a drill scenario, recording decisions and outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionId: str(),
    traineeRole: str(),
    devicePlatform: str(),
    startedAt: ts(),
    completedAt: ts(),
    finalScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAssessment = defineObject({
  apiName: "ComplianceAssessment",
  displayName: "Compliance Assessment",
  pluralDisplayName: "Compliance Assessments",
  description: "An evaluation record mapping a trainee's decision at a node against a specific regulatory framework requirement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    requirementCode: str(),
    complianceLevel: str(),
    notes: str(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScenarioContainsNode = defineLink({
  apiName: "scenarioContainsNode",
  one: {
    object: objDrillScenario,
    metadata: {
      apiName: "nodes",
      displayName: "nodes",
      pluralDisplayName: "nodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecisionNode,
    metadata: {
      apiName: "scenario",
      displayName: "scenario",
      pluralDisplayName: "scenario",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeOffersBranch = defineLink({
  apiName: "nodeOffersBranch",
  one: {
    object: objDecisionNode,
    metadata: {
      apiName: "branches",
      displayName: "branches",
      pluralDisplayName: "branches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecisionBranch,
    metadata: {
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBranchEvaluatedBy = defineLink({
  apiName: "branchEvaluatedBy",
  one: {
    object: objDecisionBranch,
    metadata: {
      apiName: "evaluatingFrameworks",
      displayName: "evaluatingFrameworks",
      pluralDisplayName: "evaluatingFrameworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryFramework,
    metadata: {
      apiName: "branch",
      displayName: "branch",
      pluralDisplayName: "branch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionUsesScenario = defineLink({
  apiName: "sessionUsesScenario",
  one: {
    object: objTraineeSession,
    metadata: {
      apiName: "scenarios",
      displayName: "scenarios",
      pluralDisplayName: "scenarios",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrillScenario,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionProducesAssessment = defineLink({
  apiName: "sessionProducesAssessment",
  one: {
    object: objTraineeSession,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateDrillScenario = defineCreateObjectAction({
  objectType: objDrillScenario,
  apiName: "create-drill-scenario",
  displayName: "Create Drill Scenario",
  description: "Author a new OT incident-response training scenario with branching nodes and terminal outcomes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenarioId: reqStr(),
    title: reqStr(),
    facilityType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScoreDecisionBranch = defineCreateObjectAction({
  objectType: objDecisionBranch,
  apiName: "score-decision-branch",
  displayName: "Score Decision Branch",
  description: "Evaluate a decision branch against a regulatory framework and assign a quality score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    branchId: reqStr(),
    actionDescription: reqStr(),
    score: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartTraineeSession = defineCreateObjectAction({
  objectType: objTraineeSession,
  apiName: "start-trainee-session",
  displayName: "Start Trainee Session",
  description: "Initiate a new training session for a trainee on a selected drill scenario.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    traineeRole: reqStr(),
    devicePlatform: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceAssessment = defineCreateObjectAction({
  objectType: objComplianceAssessment,
  apiName: "record-compliance-assessment",
  displayName: "Record Compliance Assessment",
  description: "Log a compliance evaluation of a trainee's decision against a specific regulatory requirement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    requirementCode: reqStr(),
    complianceLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteTraineeSession = defineCreateObjectAction({
  objectType: objTraineeSession,
  apiName: "complete-trainee-session",
  displayName: "Complete Trainee Session",
  description: "Finalize a training session, computing the aggregate score and marking completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    traineeRole: reqStr(),
    devicePlatform: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
