import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { useAuthState } from '@/utils/authState';

import { icons } from '@/constants/icons';
import { images } from '@/constants/images';


export type AuthMode = 'sign-in' | 'create-account' | 'forgot-password';

interface LoginFormProps {
  mode?: AuthMode;
}

const LoginForm: React.FC<LoginFormProps> = ({ mode = 'sign-in' }) => {
  const router = useRouter();
  const { isLoggedIn, login } = useAuthState();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);


  useEffect(() => {
    if (isLoggedIn) {
      router.replace('/(tabs)');
    }
  }, [isLoggedIn, router]);

  
  const isValidEmail = (value: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value.trim());
  };


  const resetErrors = () => {
    setEmailError(null);
    setPasswordError(null);
    setConfirmError(null);
  };

 
  const handleSubmit = () => {
    resetErrors();

    if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    if (mode === 'sign-in') {

      if (password.length < 6) {
        setPasswordError('Password must be at least 6 characters.');
        return;
      }

      login();
      router.replace('/(tabs)');
    } else if (mode === 'create-account') {

      if (password.length < 6) {
        setPasswordError('Password must be at least 6 characters.');
      }
      if (password !== confirmPassword) {
        setConfirmError('Passwords do not match.');
      }
      if (password.length < 6 || password !== confirmPassword) {
        return;
      }

      login();
      router.replace('/(tabs)');
    } else if (mode === 'forgot-password') {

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
      className="bg-jetBlack"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Image
        source={images.bg}
        resizeMode="cover"
        className="absolute w-full h-full z-0"
      />
      <View className="flex-1 items-center justify-center px-5 z-10">
        <Image source={icons.logo} className="w-16 h-14 mb-8" />
        <Text className="text-2xl font-bold text-white mb-6">
          {getTitle()}
        </Text>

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