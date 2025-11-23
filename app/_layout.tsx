import { AuthProvider, useAuthState } from '@/utils/authState';
import { Stack } from 'expo-router';
import './globals.css';

function AuthenticatedStack() {
  const { isLoggedIn } = useAuthState();
  return (
    <Stack>
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="filme/[id]" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(auth)/sign-in" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)/Forgot-Password" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)/create-account" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  // Provide the authentication context to the entire app
  return (
    <AuthProvider>
      <AuthenticatedStack />
    </AuthProvider>
  );
}