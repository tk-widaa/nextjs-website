export const INACTIVITY_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes
export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 64;

const FORBIDDEN_CHARS_REGEX = /[%=()\/&$#@"*':!؟+><{}\[\]`؛÷\\|¦¬×¿~%;\s]/;
const ALLOWED_USERNAME_REGEX = /^[a-zA-Z0-9._-]+$/;
const ALLOWED_EMAIL_LOCAL_REGEX = /^[a-zA-Z0-9._-]+$/;
const ALLOWED_EMAIL_DOMAIN_REGEX = /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export interface IdentifierValidationResult {
  valid: boolean;
  error?: string;
}

export function validateAdminIdentifier(raw: string): IdentifierValidationResult {
  const value = raw.trim();

  if (!value) {
    return { valid: false, error: 'يرجى إدخال اسم المستخدم أو البريد الإلكتروني.' };
  }

  if (value.length < USERNAME_MIN_LENGTH) {
    return {
      valid: false,
      error: `اسم المستخدم قصير جداً. الحد الأدنى ${USERNAME_MIN_LENGTH} أحرف.`,
    };
  }

  if (value.length > USERNAME_MAX_LENGTH) {
    return {
      valid: false,
      error: `اسم المستخدم طويل جداً. الحد الأقصى ${USERNAME_MAX_LENGTH} حرفاً.`,
    };
  }

  // If the user enters an email address, validate both parts strictly without allowing forbidden symbols
  if (value.includes('@')) {
    const parts = value.split('@');
    if (parts.length !== 2) {
      return { valid: false, error: 'صيغة البريد الإلكتروني غير صالحة.' };
    }
    const [localPart, domainPart] = parts;
    if (
      !localPart ||
      !domainPart ||
      FORBIDDEN_CHARS_REGEX.test(localPart) ||
      FORBIDDEN_CHARS_REGEX.test(domainPart) ||
      !ALLOWED_EMAIL_LOCAL_REGEX.test(localPart) ||
      !ALLOWED_EMAIL_DOMAIN_REGEX.test(domainPart)
    ) {
      return {
        valid: false,
        error:
          'اسم المستخدم أو البريد يحتوي على رموز ممنوعة. يُسمح فقط بالحروف الإنجليزية والأرقام والنقطة والشرطة السفلية والشرطة العادية.',
      };
    }
    return { valid: true };
  }

  if (FORBIDDEN_CHARS_REGEX.test(value) || !ALLOWED_USERNAME_REGEX.test(value)) {
    return {
      valid: false,
      error:
        'اسم المستخدم يحتوي على رموز ممنوعة. يُسمح فقط بالحروف الإنجليزية والأرقام والنقطة (.) والشرطة السفلية (_) والشرطة العادية (-).',
    };
  }

  return { valid: true };
}

export function sanitizeDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}
