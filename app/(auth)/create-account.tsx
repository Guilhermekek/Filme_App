// app/create-account.tsx
import LoginForm from '@/components/LoginForm';
import React from 'react';

/**
 * Account creation screen – uses the LoginForm in "create-account" mode.
 * Users can supply email, password and confirmation; on success they are
 * logged in and redirected to the protected area.
 */
export default function CreateAccount() {
  return <LoginForm mode="create-account" />;
}
