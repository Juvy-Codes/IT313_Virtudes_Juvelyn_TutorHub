import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '@/components/PrimaryButton';
import { useTheme } from '@/context/ThemeContext';

type Props = { message: string; loading?: boolean; onRetry?: () => void };

export default function StatusView({ message, loading, onRetry }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
      {loading && <ActivityIndicator color={colors.accent} />}
      <Text style={{ color: colors.text }}>{message}</Text>
      {onRetry && <PrimaryButton title="Retry" onPress={onRetry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
});
