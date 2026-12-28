import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = { Login: undefined; Register: undefined };

export type TabParamList = { Sessions: undefined; 'My Bookings': undefined; Profile: undefined };

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
  SessionDetails: { sessionId: number };
  BookSession: { sessionId: number };
};
