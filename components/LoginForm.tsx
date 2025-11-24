import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { useAuthState } from '@/utils/authState';
// Import icons and images individually to avoid relying on a barrel file. The
// project currently exposes these modules separately from `constants/icons`
// and `constants/images`. See other components for reference.
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';

/**
 * Enumeration of all supported authentication modes for the LoginForm component.
 *
 * - `sign-in` – prompts for email and password, calls the `login` function from
 *   the auth context on success and redirects to the protected area of the app.
 * - `create-account` – prompts for email, password and confirmation; performs
 *   client‑side validation and logs the user in on success. A real
 *   implementation would integrate with a backend sign‑up API.
 * - `forgot-password` – prompts only for an email address. In a real app this
 *   would trigger a password reset email. Here it simply displays a success
 *   alert and returns the user to the sign‑in page.
 */
export type AuthMode = 'sign-in' | 'create-account' | 'forgot-password';

interface LoginFormProps {
  /**
   * Determines which variant of the form to render. See {@link AuthMode} for
   * details. Defaults to `sign-in` if unspecified.
   */
  mode?: AuthMode;
}

/**
 * Reusable authentication form component. It relies on the {@link useAuthState}
 * hook to access the current authentication status and to perform login
 * operations. When the user successfully logs in, the component uses the
 * `expo-router` navigation to send them to the protected `(tabs)` stack.
 *
 * This component is intentionally self‑contained: it exposes only a `mode`
 * prop and handles all redirection and state internally. Pages such as
 * `sign-in.tsx`, `create-account.tsx` and `Forgot-Password.tsx` should
 * render this component and pass the appropriate `mode` value. Styling is
 * consistent with the rest of the app: nativewind class names are used to
 * provide dark backgrounds, rounded inputs and coloured accents.
 */
const LoginForm: React.FC<LoginFormProps> = ({ mode = 'sign-in' }) => {
  const router = useRouter();
  const { isLoggedIn, login } = useAuthState();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Validation errors
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);

  /**
   * Redirect to the protected tabs stack if the user is already logged in.
   * We perform this check on mount and whenever the `isLoggedIn` value
   * changes. Without this guard, an authenticated user could still access
   * public sign‑in or sign‑up pages via direct URL entry.
   */
  useEffect(() => {
    if (isLoggedIn) {
      router.replace('/(tabs)');
    }
  }, [isLoggedIn, router]);

  /**
   * Simple email validation using a regular expression. This helper ensures
   * that the email field contains at least one character before and after
   * an `@` symbol followed by a domain suffix. It does not guarantee that
   * the address actually exists but helps catch obvious mistakes.
   */
  const isValidEmail = (value: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value.trim());
  };

  /**
   * Resets all error messages. Use this before running new validation
   * checks to ensure stale errors do not persist across submissions.
   */
  const resetErrors = () => {
    setEmailError(null);
    setPasswordError(null);
    setConfirmError(null);
  };

  /**
   * Handles submission for all authentication modes. Depending on the mode it
   * validates the appropriate fields and either logs the user in or displays
   * a message. On success the user is redirected to either the protected
   * `(tabs)` stack or back to the sign‑in page.
   */
  const handleSubmit = () => {
    resetErrors();

    // Basic email validation for all modes
    if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    if (mode === 'sign-in') {
      // Sign‑in requires a password
      if (password.length < 6) {
        setPasswordError('Password must be at least 6 characters.');
        return;
      }
      // In a real app you would authenticate with your backend here
      login();
      router.replace('/(tabs)');
    } else if (mode === 'create-account') {
      // Create account requires password and confirmation
      if (password.length < 6) {
        setPasswordError('Password must be at least 6 characters.');
      }
      if (password !== confirmPassword) {
        setConfirmError('Passwords do not match.');
      }
      if (password.length < 6 || password !== confirmPassword) {
        return;
      }
      // Here you would normally call a sign‑up API. We simply log in.
      login();
      router.replace('/(tabs)');
    } else if (mode === 'forgot-password') {
      // No password needed, just show a success message
      Alert.alert('Password Reset', 'If this email is registered, you will receive instructions to reset your password.', [
        {
          text: 'OK',
          onPress: () => {
            router.replace('/(auth)/sign-in');
          },
        },
      ]);
    }
  };

  // Text labels vary by mode
  const getTitle = () => {
    switch (mode) {
      case 'create-account':
        return 'Create Account';
      case 'forgot-password':
        return 'Forgot Password';
      default:
        return 'Sign In';
    }
  };

  const getButtonText = () => {
    switch (mode) {
      case 'create-account':
        return 'Create Account';
      case 'forgot-password':
        return 'Send Reset Email';
      default:
        return 'Sign In';
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      className="bg-primary"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Image
        source={images.bg}
        resizeMode="cover"
        className="absolute w-full h-full z-0"
      />
      <View className="flex-1 items-center justify-center px-5 z-10">
        {/* Logo */}
        <Image source={icons.logo} className="w-16 h-14 mb-8" />
        <Text className="text-2xl font-bold text-white mb-6">
          {getTitle()}
        </Text>

        {/* Email field */}
        <View className="w-full mb-4">
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            className="w-full bg-dark-200 text-white px-4 py-3 rounded-full"
            placeholderTextColor="#A8B5DB"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            accessible
            accessibilityLabel="Email"
          />
          {emailError && (
            <Text className="text-sm text-red-500 mt-1 ml-2">{emailError}</Text>
          )}
        </View>

        {/* Password fields when appropriate */}
        {mode !== 'forgot-password' && (
          <>
            <View className="w-full mb-4">
              <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                className="w-full bg-dark-200 text-white px-4 py-3 rounded-full"
                placeholderTextColor="#A8B5DB"
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                accessible
                accessibilityLabel="Password"
              />
              {passwordError && (
                <Text className="text-sm text-red-500 mt-1 ml-2">{passwordError}</Text>
              )}
            </View>
            {mode === 'create-account' && (
              <View className="w-full mb-4">
                <TextInput
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  className="w-full bg-dark-200 text-white px-4 py-3 rounded-full"
                  placeholderTextColor="#A8B5DB"
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  accessible
                  accessibilityLabel="Confirm Password"
                />
                {confirmError && (
                  <Text className="text-sm text-red-500 mt-1 ml-2">
                    {confirmError}
                  </Text>
                )}
              </View>
            )}
          </>
        )}

        {/* Submit button */}
        <TouchableOpacity
          onPress={handleSubmit}
          className="w-full bg-secondary py-4 rounded-full mt-2"
          accessibilityRole="button"
          accessibilityLabel={getButtonText()}
        >
          <Text className="text-center text-lg font-semibold text-accent">
            {getButtonText()}
          </Text>
        </TouchableOpacity>

        {/* Additional navigation links */}
        {mode === 'sign-in' && (
          <View className="flex-row justify-between mt-4 w-full">
            <TouchableOpacity
              onPress={() => router.push('/(auth)/create-account')}
              accessibilityRole="button"
              accessibilityLabel="Create an account"
            >
              <Text className="text-accent">Create Account</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/(auth)/Forgot-Password')}
              accessibilityRole="button"
              accessibilityLabel="Forgot password"
            >
              <Text className="text-accent">Forgot Password?</Text>
            </TouchableOpacity>
          </View>
        )}
        {mode === 'create-account' && (
          <View className="flex-row justify-center mt-4 w-full">
            <Text className="text-light-300 mr-1">Already have an account?</Text>
            <TouchableOpacity
              onPress={() => router.push('/(auth)/sign-in')}
              accessibilityRole="button"
              accessibilityLabel="Sign in"
            >
              <Text className="text-accent">Sign In</Text>
            </TouchableOpacity>
          </View>
        )}
        {mode === 'forgot-password' && (
          <View className="flex-row justify-center mt-4 w-full">
            <TouchableOpacity
              onPress={() => router.push('/(auth)/sign-in')}
              accessibilityRole="button"
              accessibilityLabel="Back to sign in"
            >
              <Text className="text-accent">Back to Sign In</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginForm;