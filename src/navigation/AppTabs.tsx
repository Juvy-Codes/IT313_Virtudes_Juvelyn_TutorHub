import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '@/context/ThemeContext';
import { useBookings } from '@/hooks/useBookings';
import MyBookingsScreen from '@/screens/MyBookingsScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import SessionsScreen from '@/screens/SessionsScreen';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const icons = {
  Sessions: 'people',
  'My Bookings': 'checkmark-circle',
  Profile: 'person-circle',
} as const;

export default function AppTabs() {
  const { colors } = useTheme();
  const bookings = useBookings();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: '#FFFFFF',
        tabBarStyle: { backgroundColor: colors.card },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} color={color} size={size} />,
      })}
    >
      <Tab.Screen name="Sessions" component={SessionsScreen} options={{ headerTitle: 'TutorHub' }} />
      <Tab.Screen
        name="My Bookings"
        component={MyBookingsScreen}
        options={{ tabBarBadge: bookings.data?.length || undefined }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
