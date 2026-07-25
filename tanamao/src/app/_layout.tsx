import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';
import { BookingProvider } from '@/features/booking/store';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <BookingProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerTitleStyle: { color: colors.text },
            contentStyle: { backgroundColor: colors.background },
          }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="category/[slug]" options={{ title: 'Categoria' }} />
          <Stack.Screen name="professional/[id]" options={{ title: 'Profissional' }} />
          <Stack.Screen
            name="request/[professionalId]"
            options={{ title: 'Solicitar serviço', presentation: 'modal' }}
          />
        </Stack>
      </BookingProvider>
    </ThemeProvider>
  );
}
