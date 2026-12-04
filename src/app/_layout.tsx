
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { ActivityIndicator, Text, View, useColorScheme } from 'react-native';

import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';

import { db } from '@/database/database';
import migrations from '../../drizzle/migrations';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const { success, error } = useMigrations(db, migrations);
  const colorScheme = useColorScheme();

  if (error) {
    return (
      <View>
        <Text>Database migration failed:</Text>
        <Text>{error.message}</Text>
      </View>
    );
  }

  if (!success) {
    return (
      <View>
        <ActivityIndicator size="large" />
        <Text>Preparing your database...</Text>
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}
