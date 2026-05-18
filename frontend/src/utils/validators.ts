/**
 * Form validation utilities
 */

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  message?: string;
}

/**
 * Validate a single field value against rules
 */
export function validateField(value: string | undefined | null, rules: ValidationRule[]): ValidationResult {
  const strValue = value?.toString().trim() || '';

  for (const rule of rules) {
    // Required check
    if (rule.required && !strValue) {
      return { valid: false, message: rule.message };
    }

    // Skip other validations if value is empty and not required
    if (!strValue) continue;

    // Min length check
    if (rule.minLength && strValue.length < rule.minLength) {
      return { valid: false, message: rule.message };
    }

    // Max length check
    if (rule.maxLength && strValue.length > rule.maxLength) {
      return { valid: false, message: rule.message };
    }

    // Pattern check
    if (rule.pattern && !rule.pattern.test(strValue)) {
      return { valid: false, message: rule.message };
    }
  }

  return { valid: true };
}

/**
 * Common validation patterns
 */
export const patterns = {
  phone: /^[\d\-\(\)\s]+$/,
  postcode: /^\d{6}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  number: /^\d+$/,
};

/**
 * Pre-defined validation rules
 */
export const validationRules = {
  organizationName: [
    { required: true, message: '请输入机构名称' },
    { minLength: 2, message: '机构名称至少2个字符' },
    { maxLength: 200, message: '机构名称不能超过200个字符' },
  ],
  telNum: [
    { pattern: patterns.phone, message: '电话号码格式不正确' },
  ],
  postcode: [
    { pattern: patterns.postcode, message: '邮编必须是6位数字' },
  ],
};

/**
 * Validate entire form data
 */
export function validateForm(
  data: Record<string, unknown>,
  rules: Record<string, ValidationRule[]>
): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const [field, fieldRules] of Object.entries(rules)) {
    const value = data[field] as string | undefined;
    const result = validateField(value, fieldRules);
    
    if (!result.valid && result.message) {
      errors[field] = result.message;
    }
  }

  return errors;
}
