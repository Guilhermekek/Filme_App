import { useAuthState } from '@/utils/authState';
import { Stack } from 'expo-router';
import './globals.css';

export default function RootLayout() {
  const { isLoggedIn } = useAuthState();

  return <Stack>
    <Stack.Protected guard={isLoggedIn}>
      <Stack.Screen
      name="(tabs)"
      options={{ headerShown: false}}
      />
      <Stack.Screen
      name="filme/[id]"
      options={{headerShown: false}}
      />
    </Stack.Protected>
    <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="create-account" />
        <Stack.Screen name="Forgot-Password"/>
      </Stack.Protected>
  </Stack>
}
