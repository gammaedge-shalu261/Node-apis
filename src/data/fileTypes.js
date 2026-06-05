const ALLOWED_FILE_TYPES = ["INPUT_FILE", "OUTPUT_REF"];

function isValidFileType(fileType) {
  return ALLOWED_FILE_TYPES.includes(fileType);
}

module.exports = { ALLOWED_FILE_TYPES, isValidFileType };
