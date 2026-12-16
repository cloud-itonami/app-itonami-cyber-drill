import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDrillScenario = defineObject({
  apiName: "DrillScenario",
  displayName: "Drill Scenario",
  pluralDisplayName: "Drill Scenarios",
  description: "A complete OT cyber-incident training scenario containing decision nodes, regulatory mappings, and terminal outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenarioName: str(),
    incidentType: str(),
    facilityType: str(),
    nodeCount: int(),
    terminalOutcomeCount: int(),
    difficultyLevel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecisionNode = defineObject({
  apiName: "DecisionNode",
  displayName: "Decision Node",
  pluralDisplayName: "Decision Nodes",
  description: "A single branching point within a drill scenario where the trainee must choose an action path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    promptText: str(),
    timeLimitSeconds: int(),
    isTerminal: bool(),
    outcomeClassification: str(),
    depthInTree: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecisionBranch = defineObject({
  apiName: "DecisionBranch",
  displayName: "Decision Branch",
  pluralDisplayName: "Decision Branchs",
  description: "An individual choice option available at a decision node, with associated regulatory scoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    branchLabel: str(),
    scoreWeight: dbl(),
    isGoodChoice: bool(),
    rationale: str(),
    regulatoryAlignment: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFramework = defineObject({
  apiName: "RegulatoryFramework",
  displayName: "Regulatory Framework",
  pluralDisplayName: "Regulatory Frameworks",
  description: "An OT cybersecurity regulatory standard used to score decision branches.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameworkCode: str(),
    frameworkName: str(),
    issuingBody: str(),
    jurisdiction: str(),
    version: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTraineeSession = defineObject({
  apiName: "TraineeSession",
  displayName: "Trainee Session",
  pluralDisplayName: "Trainee Sessions",
  description: "A single training session where a trainee works through a drill scenario, recording decisions and scores.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    traineeId: str(),
    sessionStatus: str(),
    startedTimestamp: ts(),
    completedTimestamp: ts(),
    totalScore: dbl(),
    devicePlatform: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAssessment = defineObject({
  apiName: "ComplianceAssessment",
  displayName: "Compliance Assessment",
  pluralDisplayName: "Compliance Assessments",
  description: "An evaluation record mapping a trainee's decision outcomes against regulatory framework requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    overallRating: str(),
    gapCount: int(),
    remediationRequired: bool(),
    assessorId: str(),
    notes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScenarioContainsDecisionNode = defineLink({
  apiName: "scenarioContainsDecisionNode",
  one: {
    object: objDrillScenario,
    metadata: {
      apiName: "decisionNodes",
      displayName: "decisionNodes",
      pluralDisplayName: "decisionNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecisionNode,
    metadata: {
      apiName: "parentScenario",
      displayName: "parentScenario",
      pluralDisplayName: "parentScenario",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionNodeOffersBranch = defineLink({
  apiName: "decisionNodeOffersBranch",
  one: {
    object: objDecisionNode,
    metadata: {
      apiName: "availableBranches",
      displayName: "availableBranches",
      pluralDisplayName: "availableBranches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecisionBranch,
    metadata: {
      apiName: "parentDecisionNode",
      displayName: "parentDecisionNode",
      pluralDisplayName: "parentDecisionNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionBranchAlignsToFramework = defineLink({
  apiName: "decisionBranchAlignsToFramework",
  one: {
    object: objDecisionBranch,
    metadata: {
      apiName: "alignedFrameworks",
      displayName: "alignedFrameworks",
      pluralDisplayName: "alignedFrameworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryFramework,
    metadata: {
      apiName: "sourceBranch",
      displayName: "sourceBranch",
      pluralDisplayName: "sourceBranch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTraineeSessionExecutesScenario = defineLink({
  apiName: "traineeSessionExecutesScenario",
  one: {
    object: objTraineeSession,
    metadata: {
      apiName: "executedScenarios",
      displayName: "executedScenarios",
      pluralDisplayName: "executedScenarios",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrillScenario,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTraineeSessionProducesAssessment = defineLink({
  apiName: "traineeSessionProducesAssessment",
  one: {
    object: objTraineeSession,
    metadata: {
      apiName: "complianceAssessments",
      displayName: "complianceAssessments",
      pluralDisplayName: "complianceAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cyberDrillOtTrainingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cyberDrillOtTrainingGovernedRecords",
      displayName: "cyberDrillOtTrainingGovernedRecords",
      pluralDisplayName: "cyberDrillOtTrainingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrillScenario,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "cyberDrillOtTrainingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cyberDrillOtTrainingDomainItems",
      displayName: "cyberDrillOtTrainingDomainItems",
      pluralDisplayName: "cyberDrillOtTrainingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrillScenario,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateDrillScenario = defineCreateObjectAction({
  objectType: objDrillScenario,
  apiName: "create-drill-scenario",
  displayName: "Create Drill Scenario",
  description: "Author a new OT cyber-incident drill scenario with initial metadata and node structure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenarioName: reqStr(),
    incidentType: reqStr(),
    facilityType: reqStr(),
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
  description: "Initiate a new training session for a trainee against a selected drill scenario.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    traineeId: reqStr(),
    sessionStatus: reqStr(),
    startedTimestamp: reqTs(),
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
  description: "Record the trainee's choice and compute the regulatory-aligned score for a selected branch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    branchLabel: reqStr(),
    scoreWeight: reqDbl(),
    isGoodChoice: reqBool(),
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
  description: "Finalize a training session, computing aggregate scores and determining terminal outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    traineeId: reqStr(),
    sessionStatus: reqStr(),
    startedTimestamp: reqTs(),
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
  description: "Log a formal compliance assessment mapping session outcomes against regulatory requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    overallRating: reqStr(),
    gapCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
