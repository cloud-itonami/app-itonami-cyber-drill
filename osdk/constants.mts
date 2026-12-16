export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cyber-drill" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cyber-drill-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cyberdrillottraining" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCyberDrill" as const;
export const ONTOLOGY_DISPLAY_NAME = "OT Cybersecurity Decision Training Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models OT (operational-technology) cyber-incident decision drills where trainees navigate branching scenarios scored against NIST CSF 2.0, IEC 62443-3-3, METI factory guidelines, and IPA J-CSIP regula" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "cyberDrillOtTrainingToRepositoryAnchor",
    "fromObject": "DrillScenario",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "cyberDrillOtTrainingToCanonicalParent",
    "fromObject": "DrillScenario",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/cyber-drill-ot-training-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DrillScenario": "entityId",
  "DecisionNode": "entityId",
  "DecisionBranch": "entityId",
  "RegulatoryFramework": "entityId",
  "TraineeSession": "entityId",
  "ComplianceAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-drill-scenario": {
    "objectType": "DrillScenario",
    "primaryKey": "entityId"
  },
  "start-trainee-session": {
    "objectType": "TraineeSession",
    "primaryKey": "entityId"
  },
  "score-decision-branch": {
    "objectType": "DecisionBranch",
    "primaryKey": "entityId"
  },
  "complete-trainee-session": {
    "objectType": "TraineeSession",
    "primaryKey": "entityId"
  },
  "record-compliance-assessment": {
    "objectType": "ComplianceAssessment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
