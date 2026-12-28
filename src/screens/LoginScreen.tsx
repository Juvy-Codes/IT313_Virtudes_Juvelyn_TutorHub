import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text } from 'react-native';
import FormField from '@/components/FormField';
import PrimaryButton from '@/components/PrimaryButton';
import { useTheme } from '@/context/ThemeContext';
import { useSignIn } from '@/hooks/useAuthActions';
import type { AuthStackParamList } from '@/navigation/types';
import { friendlyError } from '@/utils/friendlyError';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const login = useSignIn();

  const emailError = /^\S+@\S+\.\S+$/.test(email.trim()) ? '' : 'Enter a valid email.';
  const passwordError = password.length >= 6 ? '' : 'Use at least 6 characters.';

  const submit = () => {
    setSubmitted(true);
    if (emailError || passwordError) return;
    login.mutate({ email: email.trim(), password });
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: colors.accent }]}>TutorHub</Text>
        <Text style={{ color: colors.muted }}>Sign in to book a peer tutor.</Text>
        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          error={submitted ? emailError : ''}
        />
        <FormField
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={submitted ? passwordError : ''}
        />
        {login.isError && <Text style={{ color: colors.danger }}>{friendlyError(login.error)}</Text>}
        <PrimaryButton title="Log in" onPress={submit} loading={login.isPending} />
        <PrimaryButton title="Create an account" variant="outline" onPress={() => navigation.navigate('Register')} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 32, fontWeight: '800' },
});
