<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cyber-drill — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cyber-drill-v1`
- **Display Name**: OT Cybersecurity Decision Training Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cyberDrillOtTrainingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cyberDrillOtTrainingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DrillScenario` (PK: `entityId`) — A complete OT cyber-incident training scenario containing decision nodes, regulatory mappings, and terminal outcomes.
- `DecisionNode` (PK: `entityId`) — A single branching point within a drill scenario where the trainee must choose an action path.
- `DecisionBranch` (PK: `entityId`) — An individual choice option available at a decision node, with associated regulatory scoring.
- `RegulatoryFramework` (PK: `entityId`) — An OT cybersecurity regulatory standard used to score decision branches.
- `TraineeSession` (PK: `entityId`) — A single training session where a trainee works through a drill scenario, recording decisions and scores.
- `ComplianceAssessment` (PK: `entityId`) — An evaluation record mapping a trainee's decision outcomes against regulatory framework requirements.
