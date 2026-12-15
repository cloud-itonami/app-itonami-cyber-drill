export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cyber-drill" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cyber-drill-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cyberdrillottraining" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCyberDrill" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cyber Drill OT Decision Training Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for OT cybersecurity decision-training scenarios, branching logic, and regulatory compliance scoring used in the cyber-drill WebVR application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "RegulatoryFramework": "entityId",
  "DecisionBranch": "entityId",
  "TraineeSession": "entityId",
  "ComplianceAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-drill-scenario": {
    "objectType": "DrillScenario",
    "primaryKey": "entityId"
  },
  "score-decision-branch": {
    "objectType": "DecisionBranch",
    "primaryKey": "entityId"
  },
  "start-trainee-session": {
    "objectType": "TraineeSession",
    "primaryKey": "entityId"
  },
  "record-compliance-assessment": {
    "objectType": "ComplianceAssessment",
    "primaryKey": "entityId"
  },
  "complete-trainee-session": {
    "objectType": "TraineeSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
