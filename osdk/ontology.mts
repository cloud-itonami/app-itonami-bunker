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
  description: "Common governed interface for cloud-itonami/app-itonami-bunker under ADR-2608130100 and ADR-0093.",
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

export const objVessel = defineObject({
  apiName: "Vessel",
  displayName: "Vessel",
  pluralDisplayName: "Vessels",
  description: "A maritime vessel that consumes bunker fuel and is subject to MARPOL sulphur regulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imoNumber: str(),
    vesselName: str(),
    grossTonnage: dbl(),
    isEcavessel: bool(),
    lastSurveyDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBunkerDeliveryNote = defineObject({
  apiName: "BunkerDeliveryNote",
  displayName: "BDN (Bunker Delivery Note)",
  pluralDisplayName: "BDN (Bunker Delivery Note)s",
  description: "A BDN document recording the details of a bunker fuel delivery to a vessel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deliveryNumber: str(),
    deliveryDate: ts(),
    totalMassKg: dbl(),
    supplierName: str(),
    portOfDelivery: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFuelSample = defineObject({
  apiName: "FuelSample",
  displayName: "Fuel Sample",
  pluralDisplayName: "Fuel Samples",
  description: "A quality test sample taken from a bunker delivery for laboratory analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleCode: str(),
    samplingDate: ts(),
    sulphurContentPct: dbl(),
    vanadiumContentPpm: dbl(),
    catFinesContentPpm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarpolComplianceRecord = defineObject({
  apiName: "MarpolComplianceRecord",
  displayName: "MARPOL Compliance Record",
  pluralDisplayName: "MARPOL Compliance Records",
  description: "A record evaluating whether a fuel sample meets MARPOL Annex VI sulphur limits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    sulphurLimitPct: dbl(),
    isCompliant: bool(),
    violationMarginPct: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFuelConsumptionLog = defineObject({
  apiName: "FuelConsumptionLog",
  displayName: "Fuel Consumption Log",
  pluralDisplayName: "Fuel Consumption Logs",
  description: "A log entry recording fuel consumed by a vessel during a voyage period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    voyageId: str(),
    consumedMassKg: dbl(),
    co2EmissionsTonnes: dbl(),
    logDate: ts(),
    fuelGrade: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierAgreement = defineObject({
  apiName: "SupplierAgreement",
  displayName: "Supplier Agreement",
  pluralDisplayName: "Supplier Agreements",
  description: "A contractual agreement between a bunker supplier and a vessel operator for fuel supply.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agreementNumber: str(),
    effectiveDate: ts(),
    expiryDate: ts(),
    isActive: bool(),
    pricingBasis: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselReceivesDelivery = defineLink({
  apiName: "vesselReceivesDelivery",
  one: {
    object: objVessel,
    metadata: {
      apiName: "deliveredBdnRecords",
      displayName: "deliveredBdnRecords",
      pluralDisplayName: "deliveredBdnRecords",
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

export const linkDeliveryYieldsSample = defineLink({
  apiName: "deliveryYieldsSample",
  one: {
    object: objBunkerDeliveryNote,
    metadata: {
      apiName: "sampleRecords",
      displayName: "sampleRecords",
      pluralDisplayName: "sampleRecords",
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

export const linkSampleAssessedForCompliance = defineLink({
  apiName: "sampleAssessedForCompliance",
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

export const linkVesselLogsConsumption = defineLink({
  apiName: "vesselLogsConsumption",
  one: {
    object: objVessel,
    metadata: {
      apiName: "consumptionLogEntries",
      displayName: "consumptionLogEntries",
      pluralDisplayName: "consumptionLogEntries",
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

export const linkSupplierSuppliesVessel = defineLink({
  apiName: "supplierSuppliesVessel",
  one: {
    object: objSupplierAgreement,
    metadata: {
      apiName: "coveredVessels",
      displayName: "coveredVessels",
      pluralDisplayName: "coveredVessels",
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

export const actionRegisterBunkerDelivery = defineCreateObjectAction({
  objectType: objBunkerDeliveryNote,
  apiName: "register-bunker-delivery",
  displayName: "Register Bunker Delivery",
  description: "Creates a new BDN record when fuel is delivered to a vessel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deliveryNumber: reqStr(),
    deliveryDate: reqTs(),
    totalMassKg: reqDbl(),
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
  description: "Records a new fuel quality test sample with lab analysis results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleCode: reqStr(),
    samplingDate: reqTs(),
    sulphurContentPct: reqDbl(),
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
  description: "Assesses a fuel sample against MARPOL Annex VI sulphur limits and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    sulphurLimitPct: reqDbl(),
    isCompliant: reqBool(),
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
  description: "Records fuel consumed and CO₂ emissions for a vessel voyage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    voyageId: reqStr(),
    consumedMassKg: reqDbl(),
    co2EmissionsTonnes: reqDbl(),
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
  description: "Marks a supplier agreement as active and sets the effective date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agreementNumber: reqStr(),
    effectiveDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
