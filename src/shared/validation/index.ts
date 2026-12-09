// The validation rules live in @alpha-tronex/quiz-shared (with their tests),
// shared with the web app and the API. Change a rule in the package.
export {
    validateUsername,
    validatePassword,
    validateEmail,
    validatePhone,
    validateName,
    validateUserType,
    validateZipCode,
    validateRequiredFields,
    validateForm,
    fieldErrorMap
} from '@alpha-tronex/quiz-shared';
export type { ValidationResult, FormValidationInput, FormValidationResult } from '@alpha-tronex/quiz-shared';
