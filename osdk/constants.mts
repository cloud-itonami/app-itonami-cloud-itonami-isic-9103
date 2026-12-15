export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9103" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-910-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.botanicalzoologicalconservation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9103" as const;
export const ONTOLOGY_DISPLAY_NAME = "Botanical & Zoological Garden Conservation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9103 covering living-specimen intake, jurisdiction assessment, welfare screening, specimen-transfer finalization, and specimen-release finalization across botanical gardens, zo" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/botanical-zoological-conservation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpecimenIntake": "entityId",
  "JurisdictionAssessment": "entityId",
  "WelfareScreening": "entityId",
  "SpecimenTransfer": "entityId",
  "SpecimenRelease": "entityId",
  "ConservationGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-specimen-intake": {
    "objectType": "SpecimenIntake",
    "primaryKey": "entityId"
  },
  "submit-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "conduct-welfare-screening": {
    "objectType": "WelfareScreening",
    "primaryKey": "entityId"
  },
  "finalize-specimen-transfer": {
    "objectType": "SpecimenTransfer",
    "primaryKey": "entityId"
  },
  "finalize-specimen-release": {
    "objectType": "SpecimenRelease",
    "primaryKey": "entityId"
  },
  "activate-conservation-governor": {
    "objectType": "ConservationGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
