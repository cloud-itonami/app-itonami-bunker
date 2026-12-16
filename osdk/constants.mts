export const REPO_FULL_NAME = "cloud-itonami/app-itonami-bunker" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-bunker-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bunkerfuelprocurement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBunker" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bunker Fuel Procurement Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for maritime bunker fuel procurement covering delivery notes, fuel quality sampling, MARPOL compliance, vessel tracking, and supplier agreements." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "bunkerFuelProcurementToRepositoryAnchor",
    "fromObject": "Vessel",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "bunkerFuelProcurementToCanonicalParent",
    "fromObject": "Vessel",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "SupplierAgreement": "entityId",
  "FuelConsumptionLog": "entityId"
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
  "activate-supplier-agreement": {
    "objectType": "SupplierAgreement",
    "primaryKey": "entityId"
  },
  "log-voyage-consumption": {
    "objectType": "FuelConsumptionLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
