import LoginForm from '@/components/LoginForm';
import React from 'react';

/**
 * Sign‑in screen – renders the LoginForm in "sign-in" mode.
 * This screen is only visible when the user is not authenticated,
 * as defined in your RootLayout.
 */
export default function SignIn() {
  return <LoginForm mode="sign-in" />;
}