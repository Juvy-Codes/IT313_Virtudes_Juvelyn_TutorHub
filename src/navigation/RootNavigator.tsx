import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import BookSessionScreen from '@/screens/BookSessionScreen';
import SessionDetailsScreen from '@/screens/SessionDetailsScreen';
import SplashScreen from '@/screens/SplashScreen';
import { useFilterStore } from '@/store/useFilterStore';
import AppTabs from './AppTabs';
import AuthStack from './AuthStack';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// True once the saved filter has been read from the phone.
function useStoreReady() {
  const [ready, setReady] = useState(useFilterStore.persist.hasHydrated());
  useEffect(() => {
    const stop = useFilterStore.persist.onFinishHydration(() => setReady(true));
    if (useFilterStore.persist.hasHydrated()) setReady(true);
    return stop;
  }, []);
  return ready;
}

export default function RootNavigator() {
  const { session, loading } = useAuth();
  const { isDark, colors } = useTheme();
  const ready = useStoreReady();

  if (loading || !ready) return <SplashScreen />;

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.header }, headerTintColor: '#FFFFFF' }}>
        {session ? (
          <>
            <Stack.Screen name="Main" component={AppTabs} options={{ headerShown: false, title: 'Back' }} />
            <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} options={{ title: 'Session' }} />
            <Stack.Screen
              name="BookSession"
              component={BookSessionScreen}
              options={{ presentation: 'modal', title: 'Book session' }}
            />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

