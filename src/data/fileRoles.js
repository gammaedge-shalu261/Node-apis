const ALLOWED_FILE_ROLES = ["input_reference_files", "output_reference_files"];

const FILE_ROLE_TO_TYPE = {
  input_reference_files: "INPUT_FILE",
  output_reference_files: "OUTPUT_REF",
};

function getExpectedFileType(fileRole) {
  return FILE_ROLE_TO_TYPE[fileRole] || null;
}

const ALLOWED_EXTENSIONS = {
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".xls": "application/vnd.ms-excel",
  ".csv": "text/csv",
  ".json": "application/json",
};

function isValidFileRole(fileRole) {
  return ALLOWED_FILE_ROLES.includes(fileRole);
}

function getContentType(filename) {
  const ext = filename.slice(filename.lastIndexOf(".")).toLowerCase();
  return ALLOWED_EXTENSIONS[ext] || null;
}

function isValidFilename(filename) {
  if (!filename || !filename.includes(".")) return false;
  return getContentType(filename) !== null;
}

module.exports = {
  ALLOWED_FILE_ROLES,
  FILE_ROLE_TO_TYPE,
  isValidFileRole,
  isValidFilename,
  getContentType,
  getExpectedFileType,
};
