/**
 * ========================================
 * FORM VALIDATION PROJECT - JAVASCRIPT
 * ========================================
 *
 * This project implements comprehensive form validation with:
 * - Full Name validation (minimum 5 characters)
 * - Email validation (must contain @ symbol)
 * - Phone Number validation (10 digits, not 123456789)
 * - Password validation (minimum 8 characters, not 'password' or username)
 * - Password confirmation matching
 * - Real-time validation feedback
 * - Custom error messages
 * - Password strength indicator
 * - Visual feedback with Bootstrap styling
 *
 * Uses vanilla JavaScript with event listeners (onSubmit and onChange)
 * No external validation libraries are used.
 */

// ========================================
// DOM ELEMENT REFERENCES
// ========================================

// Form element
const registrationForm = document.getElementById("registrationForm");

// Input fields
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsCheckbox = document.getElementById("terms");

// Error message containers
const fullNameError = document.getElementById("fullNameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const termsError = document.getElementById("termsError");

// Password visibility toggle buttons
const togglePasswordBtn = document.getElementById("togglePassword");
const toggleConfirmPasswordBtn = document.getElementById(
  "toggleConfirmPassword"
);

// Password strength indicator
const strengthProgress = document.getElementById("strengthProgress");
const strengthText = document.getElementById("strengthText");

// Success message
const successMessage = document.getElementById("successMessage");

// Submit and reset buttons
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");

// ========================================
// VALIDATION RULES AND ERROR MESSAGES
// ========================================

/**
 * Validation rules object containing all validation criteria
 * Each rule has a test function and corresponding error message
 */
const validationRules = {
  fullName: {
    test: (value) => value.trim().length >= 5,
    error: "Full name must be at least 5 characters long",
  },
  email: {
    test: (value) => {
      // Email must contain @ symbol and follow basic email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value);
    },
    error: "Please enter a valid email address (must contain @)",
  },
  phone: {
    test: (value) => {
      // Phone must be exactly 10 digits and not be 1234567890
      const phoneRegex = /^\d{10}$/;
      return phoneRegex.test(value) && value !== "1234567890";
    },
    error: "Phone number must be 10 digits and not 1234567890",
  },
  password: {
    test: (value, fullName) => {
      // Password validation checks:
      // 1. Must be at least 8 characters long
      // 2. Cannot be the word 'password'
      // 3. Cannot contain the user's name
      if (value.length < 8) {
        return false;
      }
      if (value.toLowerCase() === "password") {
        return false;
      }
      if (fullName && value.toLowerCase().includes(fullName.toLowerCase())) {
        return false;
      }
      return true;
    },
    error:
      'Password must be at least 8 characters and not "password" or your name',
  },
  confirmPassword: {
    test: (value, password) => {
      // Confirm password must match the password field
      return value === password;
    },
    error: "Passwords do not match",
  },
};

// ========================================
// VALIDATION FUNCTIONS
// ========================================

/**
 * Validates the full name field
 * Checks if name is at least 5 characters long
 * @returns {boolean} True if valid, false otherwise
 */
function validateFullName() {
  const value = fullNameInput.value.trim();

  // Check if field is empty
  if (!value) {
    showError(fullNameInput, fullNameError, "Full name is required");
    return false;
  }

  // Check validation rule
  if (!validationRules.fullName.test(value)) {
    showError(fullNameInput, fullNameError, validationRules.fullName.error);
    return false;
  }

  // Validation passed
  showSuccess(fullNameInput, fullNameError);
  return true;
}

/**
 * Validates the email field
 * Checks if email contains @ symbol and follows basic email format
 * @returns {boolean} True if valid, false otherwise
 */
function validateEmail() {
  const value = emailInput.value.trim();

  // Check if field is empty
  if (!value) {
    showError(emailInput, emailError, "Email address is required");
    return false;
  }

  // Check validation rule
  if (!validationRules.email.test(value)) {
    showError(emailInput, emailError, validationRules.email.error);
    return false;
  }

  // Validation passed
  showSuccess(emailInput, emailError);
  return true;
}

/**
 * Validates the phone number field
 * Checks if phone is exactly 10 digits and not 1234567890
 * @returns {boolean} True if valid, false otherwise
 */
function validatePhone() {
  const value = phoneInput.value.trim();

  // Check if field is empty
  if (!value) {
    showError(phoneInput, phoneError, "Phone number is required");
    return false;
  }

  // Check if input contains only digits
  if (!/^\d+$/.test(value)) {
    showError(phoneInput, phoneError, "Phone number must contain only digits");
    return false;
  }

  // Check validation rule
  if (!validationRules.phone.test(value)) {
    showError(phoneInput, phoneError, validationRules.phone.error);
    return false;
  }

  // Validation passed
  showSuccess(phoneInput, phoneError);
  return true;
}

/**
 * Validates the password field
 * Checks if password is at least 8 characters, not 'password', and not the user's name
 * @returns {boolean} True if valid, false otherwise
 */
function validatePassword() {
  const value = passwordInput.value;
  const fullName = fullNameInput.value.trim();

  // Check if field is empty
  if (!value) {
    showError(passwordInput, passwordError, "Password is required");
    updatePasswordStrength("");
    return false;
  }

  // Check validation rule
  if (!validationRules.password.test(value, fullName)) {
    showError(passwordInput, passwordError, validationRules.password.error);
    updatePasswordStrength(value);
    return false;
  }

  // Validation passed
  showSuccess(passwordInput, passwordError);
  updatePasswordStrength(value);
  return true;
}

/**
 * Validates the confirm password field
 * Checks if confirm password matches the password field
 * @returns {boolean} True if valid, false otherwise
 */
function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  const password = passwordInput.value;

  // Check if field is empty
  if (!value) {
    showError(
      confirmPasswordInput,
      confirmPasswordError,
      "Please confirm your password"
    );
    return false;
  }

  // Check validation rule
  if (!validationRules.confirmPassword.test(value, password)) {
    showError(
      confirmPasswordInput,
      confirmPasswordError,
      validationRules.confirmPassword.error
    );
    return false;
  }

  // Validation passed
  showSuccess(confirmPasswordInput, confirmPasswordError);
  return true;
}

/**
 * Validates the terms and conditions checkbox
 * Checks if user has agreed to terms
 * @returns {boolean} True if valid, false otherwise
 */
function validateTerms() {
  if (!termsCheckbox.checked) {
    showError(
      termsCheckbox,
      termsError,
      "You must agree to the Terms and Conditions"
    );
    return false;
  }

  // Validation passed
  termsError.textContent = "";
  termsCheckbox.classList.remove("is-invalid");
  return true;
}

// ========================================
// VISUAL FEEDBACK FUNCTIONS
// ========================================

/**
 * Shows error state for an input field
 * Adds error class and displays error message
 * @param {HTMLElement} input - The input element
 * @param {HTMLElement} errorElement - The error message container
 * @param {string} message - The error message to display
 */
function showError(input, errorElement, message) {
  // Add invalid class for Bootstrap styling
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");

  // Display error message
  errorElement.textContent = message;
  errorElement.style.display = "block";
}

/**
 * Shows success state for an input field
 * Removes error class and hides error message
 * @param {HTMLElement} input - The input element
 * @param {HTMLElement} errorElement - The error message container
 */
function showSuccess(input, errorElement) {
  // Add valid class for Bootstrap styling
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");

  // Hide error message
  errorElement.textContent = "";
  errorElement.style.display = "none";
}

/**
 * Updates the password strength indicator
 * Shows visual feedback on password strength
 * @param {string} password - The password to evaluate
 */
function updatePasswordStrength(password) {
  // If password is empty, reset the strength indicator
  if (!password) {
    strengthProgress.style.width = "0%";
    strengthProgress.style.backgroundColor = "#ef4444";
    strengthText.textContent = "";
    strengthText.className = "strength-text";
    return;
  }

  // Calculate password strength based on various criteria
  let strength = 0;
  let strengthLabel = "";

  // Check password length
  if (password.length >= 8) strength += 1;
  if (password.length >= 12) strength += 1;
  if (password.length >= 16) strength += 1;

  // Check for uppercase letters
  if (/[A-Z]/.test(password)) strength += 1;

  // Check for lowercase letters
  if (/[a-z]/.test(password)) strength += 1;

  // Check for numbers
  if (/\d/.test(password)) strength += 1;

  // Check for special characters
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength += 2;

  // Determine strength level and update visual indicator
  let percentage = 0;
  let color = "";

  if (strength < 2) {
    percentage = 25;
    color = "#ef4444"; // Red
    strengthLabel = "Weak";
  } else if (strength < 4) {
    percentage = 50;
    color = "#f59e0b"; // Orange
    strengthLabel = "Fair";
  } else if (strength < 6) {
    percentage = 75;
    color = "#3b82f6"; // Blue
    strengthLabel = "Good";
  } else {
    percentage = 100;
    color = "#10b981"; // Green
    strengthLabel = "Strong";
  }

  // Update the visual progress bar
  strengthProgress.style.width = percentage + "%";
  strengthProgress.style.backgroundColor = color;

  // Update the strength text label
  strengthText.textContent = "Password Strength: " + strengthLabel;
  strengthText.className =
    "strength-text strength-" + strengthLabel.toLowerCase();
}

// ========================================
// PASSWORD VISIBILITY TOGGLE
// ========================================

/**
 * Toggles password field visibility
 * Switches between password and text input types
 */
function togglePasswordVisibility(inputElement, buttonElement) {
  // Get the current input type
  const currentType = inputElement.type;

  // Toggle between password and text
  if (currentType === "password") {
    inputElement.type = "text";
    buttonElement.innerHTML = '<i class="fas fa-eye-slash"></i>';
  } else {
    inputElement.type = "password";
    buttonElement.innerHTML = '<i class="fas fa-eye"></i>';
  }
}

// ========================================
// FORM SUBMISSION HANDLER
// ========================================

/**
 * Handles form submission
 * Validates all fields before allowing submission
 * @param {Event} event - The form submission event
 */
function handleFormSubmit(event) {
  // Prevent default form submission behavior
  event.preventDefault();

  // Validate all form fields
  const isFullNameValid = validateFullName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isPasswordValid = validatePassword();
  const isConfirmPasswordValid = validateConfirmPassword();
  const isTermsValid = validateTerms();

  // Check if all validations passed
  if (
    isFullNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isPasswordValid &&
    isConfirmPasswordValid &&
    isTermsValid
  ) {
    // All validations passed - show success message
    showSuccessMessage();

    // Reset form after 2 seconds
    setTimeout(() => {
      registrationForm.reset();
      resetFormState();
    }, 2000);
  }
}

/**
 * Shows success message and hides form
 * Displays a confirmation message to the user
 */
function showSuccessMessage() {
  // Hide the form
  registrationForm.style.display = "none";

  // Show the success message
  successMessage.classList.remove("d-none");
  successMessage.classList.add("show");

  // Auto-hide success message after 5 seconds
  setTimeout(() => {
    successMessage.classList.remove("show");
    successMessage.classList.add("d-none");
    registrationForm.style.display = "block";
  }, 5000);
}

/**
 * Resets the form state
 * Clears all validation classes and error messages
 */
function resetFormState() {
  // Clear all input validation classes
  const inputs = registrationForm.querySelectorAll(
    ".form-control, .form-check-input"
  );
  inputs.forEach((input) => {
    input.classList.remove("is-invalid", "is-valid");
  });

  // Clear all error messages
  const errorElements = registrationForm.querySelectorAll(".invalid-feedback");
  errorElements.forEach((element) => {
    element.textContent = "";
    element.style.display = "none";
  });

  // Reset password strength indicator
  updatePasswordStrength("");
}

// ========================================
// EVENT LISTENERS SETUP
// ========================================

/**
 * Initializes all event listeners for form validation
 * Sets up onChange listeners for real-time validation
 * Sets up onSubmit listener for form submission
 */
function initializeEventListeners() {
  // Full Name - onChange validation
  fullNameInput.addEventListener("change", validateFullName);
  fullNameInput.addEventListener("input", function () {
    // Real-time validation as user types
    if (this.value.trim().length >= 5) {
      validateFullName();
    }
  });

  // Email - onChange validation
  emailInput.addEventListener("change", validateEmail);
  emailInput.addEventListener("input", function () {
    // Real-time validation as user types
    if (this.value.includes("@")) {
      validateEmail();
    }
  });

  // Phone Number - onChange validation
  phoneInput.addEventListener("change", validatePhone);
  phoneInput.addEventListener("input", function () {
    // Only allow digits
    this.value = this.value.replace(/[^\d]/g, "");

    // Real-time validation as user types
    if (this.value.length === 10) {
      validatePhone();
    }
  });

  // Password - onChange validation and strength update
  passwordInput.addEventListener("change", validatePassword);
  passwordInput.addEventListener("input", function () {
    // Update password strength in real-time
    updatePasswordStrength(this.value);

    // Validate password if it meets minimum length
    if (this.value.length >= 8) {
      validatePassword();
    }
  });

  // Confirm Password - onChange validation
  confirmPasswordInput.addEventListener("change", validateConfirmPassword);
  confirmPasswordInput.addEventListener("input", function () {
    // Real-time validation as user types
    if (this.value === passwordInput.value && this.value.length > 0) {
      validateConfirmPassword();
    }
  });

  // Terms Checkbox - onChange validation
  termsCheckbox.addEventListener("change", validateTerms);

  // Form Submission - onSubmit event listener
  registrationForm.addEventListener("submit", handleFormSubmit);

  // Password visibility toggle buttons
  togglePasswordBtn.addEventListener("click", function (e) {
    e.preventDefault();
    togglePasswordVisibility(passwordInput, togglePasswordBtn);
  });

  toggleConfirmPasswordBtn.addEventListener("click", function (e) {
    e.preventDefault();
    togglePasswordVisibility(confirmPasswordInput, toggleConfirmPasswordBtn);
  });

  // Reset button - clear form state
  resetBtn.addEventListener("click", function () {
    setTimeout(resetFormState, 0);
  });
}

// ========================================
// INITIALIZATION
// ========================================

/**
 * Initializes the form when DOM is ready
 * Sets up all event listeners and prepares the form for use
 */
function initializeForm() {
  // Initialize all event listeners
  initializeEventListeners();

  // Log initialization complete
  console.log("Form validation initialized successfully");
}

// Wait for DOM to be fully loaded before initializing
if (document.readyState === "loading") {
  // If DOM is still loading, wait for DOMContentLoaded event
  document.addEventListener("DOMContentLoaded", initializeForm);
} else {
  // If DOM is already loaded, initialize immediately
  initializeForm();
}
