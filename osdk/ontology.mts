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

export const objVessel = defineObject({
  apiName: "Vessel",
  displayName: "Vessel",
  pluralDisplayName: "Vessels",
  description: "A maritime vessel that consumes bunker fuel and is subject to MARPOL Annex VI sulphur emission limits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imoNumber: str(),
    vesselName: str(),
    grossTonnage: dbl(),
    isEcaVessel: bool(),
    lastSurveyDate: ts(),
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

export const objBunkerDeliveryNote = defineObject({
  apiName: "BunkerDeliveryNote",
  displayName: "Bunker Delivery Note",
  pluralDisplayName: "Bunker Delivery Notes",
  description: "A BDN recording the receipt of bunker fuel at a vessel, including quantity, grade, and supplier details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deliveryDate: ts(),
    fuelGrade: str(),
    quantityMetricTons: dbl(),
    sulphurContentPercent: dbl(),
    isCompliant: bool(),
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

export const objFuelSample = defineObject({
  apiName: "FuelSample",
  displayName: "Fuel Sample",
  pluralDisplayName: "Fuel Samples",
  description: "A quality test sample taken from a bunker delivery for laboratory analysis of sulphur, vanadium, and cat fines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleDate: ts(),
    sulphurResultPercent: dbl(),
    vanadiumResultPpm: dbl(),
    catFinesResultPpm: dbl(),
    isQualityPass: bool(),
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

export const objMarpolComplianceRecord = defineObject({
  apiName: "MarpolComplianceRecord",
  displayName: "MARPOL Compliance Record",
  pluralDisplayName: "MARPOL Compliance Records",
  description: "A regulatory compliance record evaluating a vessel's fuel against MARPOL Annex VI sulphur emission thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    sulphurLimitPercent: dbl(),
    measuredSulphurPercent: dbl(),
    isCompliant: bool(),
    violationSeverity: str(),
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

export const objSupplierAgreement = defineObject({
  apiName: "SupplierAgreement",
  displayName: "Supplier Agreement",
  pluralDisplayName: "Supplier Agreements",
  description: "A contractual agreement between a bunker fuel supplier and a vessel operator governing supply terms and pricing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    contractStart: ts(),
    contractEnd: ts(),
    agreedVolumeMetricTons: dbl(),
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

export const objFuelConsumptionLog = defineObject({
  apiName: "FuelConsumptionLog",
  displayName: "Fuel Consumption Log",
  pluralDisplayName: "Fuel Consumption Logs",
  description: "A log entry recording fuel consumed by a vessel during a voyage, used for CO2 emission aggregation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    voyageId: str(),
    consumptionMetricTons: dbl(),
    co2EmissionTons: dbl(),
    logDate: ts(),
    isVerified: bool(),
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

export const linkVesselReceivesDelivery = defineLink({
  apiName: "vesselReceivesDelivery",
  one: {
    object: objVessel,
    metadata: {
      apiName: "deliveryNotes",
      displayName: "deliveryNotes",
      pluralDisplayName: "deliveryNotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunkerDeliveryNote,
    metadata: {
      apiName: "receivingVessel",
      displayName: "receivingVessel",
      pluralDisplayName: "receivingVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliveryHasSample = defineLink({
  apiName: "deliveryHasSample",
  one: {
    object: objBunkerDeliveryNote,
    metadata: {
      apiName: "fuelSamples",
      displayName: "fuelSamples",
      pluralDisplayName: "fuelSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuelSample,
    metadata: {
      apiName: "sourceDelivery",
      displayName: "sourceDelivery",
      pluralDisplayName: "sourceDelivery",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSampleAssessesCompliance = defineLink({
  apiName: "sampleAssessesCompliance",
  one: {
    object: objFuelSample,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarpolComplianceRecord,
    metadata: {
      apiName: "assessedSample",
      displayName: "assessedSample",
      pluralDisplayName: "assessedSample",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplierSuppliesVessel = defineLink({
  apiName: "supplierSuppliesVessel",
  one: {
    object: objSupplierAgreement,
    metadata: {
      apiName: "suppliedVessels",
      displayName: "suppliedVessels",
      pluralDisplayName: "suppliedVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVessel,
    metadata: {
      apiName: "supplyingAgreement",
      displayName: "supplyingAgreement",
      pluralDisplayName: "supplyingAgreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselLogsConsumption = defineLink({
  apiName: "vesselLogsConsumption",
  one: {
    object: objVessel,
    metadata: {
      apiName: "consumptionLogs",
      displayName: "consumptionLogs",
      pluralDisplayName: "consumptionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuelConsumptionLog,
    metadata: {
      apiName: "loggedVessel",
      displayName: "loggedVessel",
      pluralDisplayName: "loggedVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "bunkerFuelProcurementToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "bunkerFuelProcurementGovernedRecords",
      displayName: "bunkerFuelProcurementGovernedRecords",
      pluralDisplayName: "bunkerFuelProcurementGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVessel,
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
  apiName: "bunkerFuelProcurementToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "bunkerFuelProcurementDomainItems",
      displayName: "bunkerFuelProcurementDomainItems",
      pluralDisplayName: "bunkerFuelProcurementDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVessel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterBunkerDelivery = defineCreateObjectAction({
  objectType: objBunkerDeliveryNote,
  apiName: "register-bunker-delivery",
  displayName: "Register Bunker Delivery",
  description: "Creates a new Bunker Delivery Note record when fuel is received at a vessel, capturing grade, quantity, and initial sulphur content.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deliveryDate: reqTs(),
    fuelGrade: reqStr(),
    quantityMetricTons: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFuelSample = defineCreateObjectAction({
  objectType: objFuelSample,
  apiName: "submit-fuel-sample",
  displayName: "Submit Fuel Sample",
  description: "Records a laboratory fuel sample with sulphur, vanadium, and cat fines analysis results linked to a delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleDate: reqTs(),
    sulphurResultPercent: reqDbl(),
    vanadiumResultPpm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateMarpolCompliance = defineCreateObjectAction({
  objectType: objMarpolComplianceRecord,
  apiName: "evaluate-marpol-compliance",
  displayName: "Evaluate MARPOL Compliance",
  description: "Assesses a vessel's fuel samples against MARPOL Annex VI sulphur limits (0.50% general waters, 0.10% ECA) and records compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    sulphurLimitPercent: reqDbl(),
    measuredSulphurPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSupplierAgreement = defineCreateObjectAction({
  objectType: objSupplierAgreement,
  apiName: "activate-supplier-agreement",
  displayName: "Activate Supplier Agreement",
  description: "Activates a supplier agreement, making it eligible for bunker fuel deliveries under the contracted terms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    contractStart: reqTs(),
    contractEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogVoyageConsumption = defineCreateObjectAction({
  objectType: objFuelConsumptionLog,
  apiName: "log-voyage-consumption",
  displayName: "Log Voyage Consumption",
  description: "Records fuel consumed by a vessel during a voyage along with estimated CO2 emissions for aggregation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    voyageId: reqStr(),
    consumptionMetricTons: reqDbl(),
    co2EmissionTons: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
