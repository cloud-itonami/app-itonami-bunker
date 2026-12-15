export const REPO_FULL_NAME = "cloud-itonami/app-itonami-bunker" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-bunker-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bunkerfuelprocurement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBunker" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bunker Fuel Procurement Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for maritime bunker fuel delivery, quality testing, MARPOL VI sulphur compliance, and vessel fuel-consumption tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bunker-fuel-procurement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Vessel": "entityId",
  "BunkerDeliveryNote": "entityId",
  "FuelSample": "entityId",
  "MarpolComplianceRecord": "entityId",
  "FuelConsumptionLog": "entityId",
  "SupplierAgreement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-bunker-delivery": {
    "objectType": "BunkerDeliveryNote",
    "primaryKey": "entityId"
  },
  "submit-fuel-sample": {
    "objectType": "FuelSample",
    "primaryKey": "entityId"
  },
  "evaluate-marpol-compliance": {
    "objectType": "MarpolComplianceRecord",
    "primaryKey": "entityId"
  },
  "log-voyage-consumption": {
    "objectType": "FuelConsumptionLog",
    "primaryKey": "entityId"
  },
  "activate-supplier-agreement": {
    "objectType": "SupplierAgreement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
