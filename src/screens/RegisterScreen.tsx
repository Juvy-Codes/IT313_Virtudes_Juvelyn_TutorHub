import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text } from 'react-native';
import FormField from '@/components/FormField';
import PrimaryButton from '@/components/PrimaryButton';
import { useTheme } from '@/context/ThemeContext';
import { useSignUp } from '@/hooks/useAuthActions';
import type { AuthStackParamList } from '@/navigation/types';
import { friendlyError } from '@/utils/friendlyError';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const register = useSignUp();

  const emailError = /^\S+@\S+\.\S+$/.test(email.trim()) ? '' : 'Enter a valid email.';
  const passwordError = password.length >= 6 ? '' : 'Use at least 6 characters.';
  const confirmError = confirm === password ? '' : 'Passwords do not match.';

  const submit = () => {
    setSubmitted(true);
    if (emailError || passwordError || confirmError) return;
    register.mutate(
      { email: email.trim(), password },
      {
        onSuccess: (signedIn) => {
          if (signedIn) return;
          Alert.alert('Account created', 'Check your email, then log in.');
          navigation.navigate('Login');
        },
      },
    );
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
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
        <FormField
          label="Confirm password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          error={submitted ? confirmError : ''}
        />
        {register.isError && <Text style={{ color: colors.danger }}>{friendlyError(register.error)}</Text>}
        <PrimaryButton title="Register" onPress={submit} loading={register.isPending} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 24, gap: 12 },
});