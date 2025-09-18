
export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const ACCEPTED_FILES = {
  'PDF to Word': {
    'application/pdf': ['.pdf'],
  },
  'Word to PDF': {
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  },
};
