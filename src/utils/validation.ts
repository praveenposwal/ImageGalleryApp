/**
 * Checks if the provided email string matches a standard email format.
 * Equivalent to Android's Patterns.EMAIL_ADDRESS.matcher(email).matches()
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Checks if the provided phone string is exactly 10 digits and numeric only.
 * Equivalent to matching an input pattern or running digitsOnly check in Kotlin
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
}

/**
 * Checks if the password meets the complexity requirements:
 * - Minimum 8 characters
 * - Contains at least 1 number
 * Equivalent to a custom PasswordValidator in Android
 */
export function isValidPassword(password: string): boolean {
  if (password.length < 8) {
    return false;
  }
  // Check for at least one digit
  return /\d/.test(password);
}

