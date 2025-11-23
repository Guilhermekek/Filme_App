// app/Forgot-Password.tsx
import LoginForm from '@/components/LoginForm';
import React from 'react';

/**
 * Forgot Password screen – renders the LoginForm in "forgot-password" mode.
 * Users supply an email address; the form displays a reset-notification message
 * and redirects back to the sign‑in page.
 */
export default function ForgotPassword() {
  return <LoginForm mode="forgot-password" />;
}
