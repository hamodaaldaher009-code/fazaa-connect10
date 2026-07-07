/**
 * Bot Protection Utilities
 * Implements multiple layers of bot detection without reCAPTCHA
 */

// Rate limiting - track submissions per IP/session
const submissionAttempts = new Map();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_ATTEMPTS_PER_MINUTE = 5;

export const checkRateLimit = (identifier = 'global') => {
  const now = Date.now();
  
  if (!submissionAttempts.has(identifier)) {
    submissionAttempts.set(identifier, []);
  }
  
  const attempts = submissionAttempts.get(identifier);
  
  // Remove old attempts outside the window
  const recentAttempts = attempts.filter(time => now - time < RATE_LIMIT_WINDOW);
  
  if (recentAttempts.length >= MAX_ATTEMPTS_PER_MINUTE) {
    return { allowed: false, message: 'Too many submissions. Please try again later.' };
  }
  
  recentAttempts.push(now);
  submissionAttempts.set(identifier, recentAttempts);
  
  return { allowed: true };
};

// Honeypot field - hidden field that bots typically fill
export const createHoneypotField = () => {
  return {
    name: 'website_url',
    value: '',
    isHoneypot: true
  };
};

export const validateHoneypot = (honeypotValue) => {
  // If honeypot field is filled, it's likely a bot
  if (honeypotValue && honeypotValue.trim() !== '') {
    return { valid: false, message: 'Invalid submission detected' };
  }
  return { valid: true };
};

// Behavioral analysis - check for suspicious patterns
export const analyzeBehavior = (formData, submissionTime) => {
  const issues = [];
  
  // Check if form was filled too quickly (likely bot)
  if (submissionTime < 2000) {
    issues.push('Form completed too quickly');
  }
  
  // Check for suspicious patterns in data
  if (formData.name && /^[a-z0-9]{20,}$/i.test(formData.name)) {
    issues.push('Suspicious name pattern');
  }
  
  // Check for repeated characters (common bot pattern)
  if (formData.mobile && /(.)\1{3,}/.test(formData.mobile)) {
    issues.push('Suspicious phone pattern');
  }
  
  // Check for valid mobile format (UAE numbers)
  if (formData.mobile && !/^(05|971)[0-9]{8}$/.test(formData.mobile.replace(/\D/g, ''))) {
    issues.push('Invalid phone format');
  }
  
  return {
    isSuspicious: issues.length > 0,
    issues: issues,
    riskScore: Math.min(issues.length * 25, 100)
  };
};

// Session fingerprinting - detect unusual patterns
export const getSessionFingerprint = () => {
  const fingerprint = {
    userAgent: navigator.userAgent,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    timestamp: Date.now()
  };
  
  return JSON.stringify(fingerprint);
};

// Validate form submission with multiple checks
export const validateFormSubmission = (formData, honeypotValue, submissionTime) => {
  const checks = {
    honeypot: validateHoneypot(honeypotValue),
    rateLimit: checkRateLimit('form-submission'),
    behavior: analyzeBehavior(formData, submissionTime)
  };
  
  const isValid = 
    checks.honeypot.valid && 
    checks.rateLimit.allowed && 
    !checks.behavior.isSuspicious;
  
  return {
    isValid,
    checks,
    message: !isValid ? 'Submission validation failed. Please try again.' : null
  };
};

// Track form interaction time
export const trackFormInteractionTime = () => {
  let startTime = Date.now();
  
  return {
    getElapsedTime: () => Date.now() - startTime,
    reset: () => { startTime = Date.now(); }
  };
};
