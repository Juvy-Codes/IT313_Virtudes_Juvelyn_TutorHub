import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'solid' | 'outline' | 'danger';
};

export default function PrimaryButton({ title, onPress, disabled, loading, variant = 'solid' }: Props) {
  const { colors } = useTheme();
  const tint = variant === 'danger' ? colors.danger : colors.primary;
  const textColor = variant === 'solid' ? colors.onPrimary : tint;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        { borderColor: tint, backgroundColor: variant === 'solid' ? tint : 'transparent' },
        (pressed || disabled || loading) && styles.dim,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { padding: 14, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  dim: { opacity: 0.6 },
  text: { fontWeight: '700' },
});
