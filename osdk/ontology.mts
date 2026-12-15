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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9103 under ADR-2608130100 and ADR-0093.",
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

export const objSpecimenIntake = defineObject({
  apiName: "SpecimenIntake",
  displayName: "Specimen Intake Record",
  pluralDisplayName: "Specimen Intake Records",
  description: "A registered living-specimen intake event at a botanical garden, zoological park, or nature reserve, capturing origin, species classification, and initial condition assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    speciesTaxonomy: str(),
    originFacility: str(),
    intakeTimestamp: ts(),
    conditionGrade: str(),
    quarantineRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Regulatory and legal assessment determining whether a specimen may be held, transferred, or released under applicable conservation and wildlife law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulatoryBody: str(),
    permitNumber: str(),
    assessmentTimestamp: ts(),
    complianceScore: dbl(),
    restrictionLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWelfareScreening = defineObject({
  apiName: "WelfareScreening",
  displayName: "Welfare Screening Record",
  pluralDisplayName: "Welfare Screening Records",
  description: "Animal welfare or plant health screening evaluating the specimen's fitness for continued holding, transfer, or release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningProtocol: str(),
    welfareScore: dbl(),
    screeningTimestamp: ts(),
    veterinaryNotes: str(),
    screeningPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpecimenTransfer = defineObject({
  apiName: "SpecimenTransfer",
  displayName: "Specimen Transfer Record",
  pluralDisplayName: "Specimen Transfer Records",
  description: "Finalized transfer event documenting the movement of a specimen between conservation facilities, including chain-of-custody and authorization details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFacility: str(),
    destinationFacility: str(),
    transferTimestamp: ts(),
    chainOfCustodyHash: str(),
    transferAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpecimenRelease = defineObject({
  apiName: "SpecimenRelease",
  displayName: "Specimen Release Record",
  pluralDisplayName: "Specimen Release Records",
  description: "Finalized release event documenting the return or release of a specimen back to the wild or to a qualified receiving institution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseLocation: str(),
    releaseTimestamp: ts(),
    postReleaseMonitoring: bool(),
    monitoringDurationDays: int(),
    releaseAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConservationGovernor = defineObject({
  apiName: "ConservationGovernor",
  displayName: "Conservation Governor",
  pluralDisplayName: "Conservation Governors",
  description: "Governance entity that oversees specimen lifecycle operations, enforces policy invariants, and maintains the audit ledger for a conservation facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    governorRole: str(),
    activationTimestamp: ts(),
    policyVersion: str(),
    auditLedgerActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSpecimenIntakeJurisdictionAssessment = defineLink({
  apiName: "specimenIntakeJurisdictionAssessment",
  one: {
    object: objSpecimenIntake,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecimenIntakeWelfareScreening = defineLink({
  apiName: "specimenIntakeWelfareScreening",
  one: {
    object: objSpecimenIntake,
    metadata: {
      apiName: "welfareScreenings",
      displayName: "welfareScreenings",
      pluralDisplayName: "welfareScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWelfareScreening,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWelfareScreeningSpecimenTransfer = defineLink({
  apiName: "welfareScreeningSpecimenTransfer",
  one: {
    object: objWelfareScreening,
    metadata: {
      apiName: "specimenTransfers",
      displayName: "specimenTransfers",
      pluralDisplayName: "specimenTransfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecimenTransfer,
    metadata: {
      apiName: "welfareScreenings",
      displayName: "welfareScreenings",
      pluralDisplayName: "welfareScreenings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecimenTransferSpecimenRelease = defineLink({
  apiName: "specimenTransferSpecimenRelease",
  one: {
    object: objSpecimenTransfer,
    metadata: {
      apiName: "specimenReleases",
      displayName: "specimenReleases",
      pluralDisplayName: "specimenReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecimenRelease,
    metadata: {
      apiName: "specimenTransfers",
      displayName: "specimenTransfers",
      pluralDisplayName: "specimenTransfers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConservationGovernorSpecimenIntake = defineLink({
  apiName: "conservationGovernorSpecimenIntake",
  one: {
    object: objConservationGovernor,
    metadata: {
      apiName: "governedIntakes",
      displayName: "governedIntakes",
      pluralDisplayName: "governedIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecimenIntake,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSpecimenIntake = defineCreateObjectAction({
  objectType: objSpecimenIntake,
  apiName: "register-specimen-intake",
  displayName: "Register Specimen Intake",
  description: "Creates a new specimen intake record with species taxonomy, origin facility, and initial condition assessment, triggering quarantine evaluation if required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    speciesTaxonomy: reqStr(),
    originFacility: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "submit-jurisdiction-assessment",
  displayName: "Submit Jurisdiction Assessment",
  description: "Records a regulatory assessment for a specimen including permit verification, compliance scoring, and restriction-level determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulatoryBody: reqStr(),
    permitNumber: reqStr(),
    assessmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductWelfareScreening = defineCreateObjectAction({
  objectType: objWelfareScreening,
  apiName: "conduct-welfare-screening",
  displayName: "Conduct Welfare Screening",
  description: "Initiates and records a welfare or plant-health screening against the applicable protocol, computing the composite welfare score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningProtocol: reqStr(),
    welfareScore: reqDbl(),
    screeningTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeSpecimenTransfer = defineCreateObjectAction({
  objectType: objSpecimenTransfer,
  apiName: "finalize-specimen-transfer",
  displayName: "Finalize Specimen Transfer",
  description: "Completes a specimen transfer between facilities by verifying chain-of-custody integrity and recording the authorization decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFacility: reqStr(),
    destinationFacility: reqStr(),
    transferTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeSpecimenRelease = defineCreateObjectAction({
  objectType: objSpecimenRelease,
  apiName: "finalize-specimen-release",
  displayName: "Finalize Specimen Release",
  description: "Completes a specimen release event by confirming release location, authorization status, and post-release monitoring requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseLocation: reqStr(),
    releaseTimestamp: reqTs(),
    postReleaseMonitoring: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateConservationGovernor = defineCreateObjectAction({
  objectType: objConservationGovernor,
  apiName: "activate-conservation-governor",
  displayName: "Activate Conservation Governor",
  description: "Activates a new conservation governor for a facility, binding the policy version and enabling the immutable audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    governorRole: reqStr(),
    activationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
