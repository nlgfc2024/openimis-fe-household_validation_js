export const HOUSEHOLD_VALIDATION_MODULE_NAME = 'householdValidation';
export const HOUSEHOLD_VALIDATION_MAIN_MENU_CONTRIBUTION_KEY = 'householdValidation.MainMenu';
export const HOUSEHOLD_VALIDATION_CONFIG_MODULE_NAME = 'fe-household_validation';
// Actions slot rendered in the header of the individual module's GroupSearcher
export const INDIVIDUAL_GROUP_MENU_CONTRIBUTION_KEY = 'individual.group.GroupMenu';
export const INDIVIDUAL_VALIDATE_CONTRIBUTION_KEY = 'individual.IndividualsUploadDialog';

// Rights — must match the codes the BE (openimis-be-household_validation)
export const RIGHT_HOUSEHOLD_VALIDATION_SEARCH = 958001;
export const RIGHT_HOUSEHOLD_VALIDATION_GENERATE = 958001;
export const RIGHT_HOUSEHOLD_VALIDATION_UPLOAD = 958002;
export const RIGHT_HOUSEHOLD_VALIDATION_HISTORY = 958003;
export const RIGHT_HOUSEHOLD_VALIDATION_ERROR_REPORT = 958004;
export const RIGHT_INDIVIDUAL_CREATE = 159002;
export const KYC_DETAILS_WORKFLOW_NAME = 'Python KYC Details';
export const KYC_DETAILS_WORKFLOW_GROUP = 'individual';
export const PRIMARY_WORKER_NATIONAL_ID_REQUIRED = 'PRIMARY_WORKER_NATIONAL_ID_REQUIRED';

// Search / Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const ROWS_PER_PAGE_OPTIONS = [10, 20, 50, 100];
export const CONTAINS_LOOKUP = 'Icontains';
export const DEFAULT_DEBOUNCE_TIME = 500;
export const EMPTY_STRING = '';

export const GENERATE_VALIDATION_LIST_RESULT_PROJECTION = [
  'batchId',
  'fileName',
  'fileBase64',
  'totalHouseholds',
  'totalIndividuals',
  'selectedHouseholds',
  'selectedIndividuals',
  'selectedFemaleHeadedHouseholds',
  'selectedYouthHouseholds',
  'reserveHouseholds',
  `villageBreakdown {
    villageId
    villageCode
    villageName
    eligibleHouseholds
    exactAllocation
    allocatedHouseholds
    selectedHouseholds
    selectedIndividuals
    reserveHouseholds
  }`,
];

export const VALIDATION_PREVIEW_PROJECTION = [
  'rowType',
  'category',
  'groupUuid',
  'groupCode',
  'headName',
  'individualUuid',
  'individualFirstName',
  'individualLastName',
  'individualDob',
  'individualAge',
  'individualGender',
  'fitForWork',
  'currentRecipientType',
  'region',
  'district',
  'municipality',
  'village',
  'wealthQuintile',
  'lastVerifiedDate',
  'validationStatus',
  'kycStatus',
  'prospectiveProjects',
];

export const UPLOAD_VALIDATION_LIST_RESULT_PROJECTION = [
  'batchId',
  'uploadAttemptId',
  'rowsRead',
  'participantsVerified',
  'participantsNotVerified',
  'participantsRejected',
  'householdsVerified',
  'householdsNotVerified',
  'householdsWithMultiplePrimaryWorkers',
  'participantUpdates',
  'errors',
  'errorMessages',
  'errorCodes',
  'errorReportFileName',
  'errorReportFileBase64',
];
