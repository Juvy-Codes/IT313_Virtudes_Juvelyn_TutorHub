import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

type Props = TextInputProps & { label: string; error?: string };

export default function FormField({ label, error, ...inputProps }: Props) {
  const { colors } = useTheme();
  return (
    <View style={styles.wrap}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        {...inputProps}
        style={[
          styles.input,
          { color: colors.text, backgroundColor: colors.card },
          { borderColor: error ? colors.danger : colors.border },
        ]}
      />
      {!!error && <Text style={{ color: colors.danger }}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4 },
  label: { fontWeight: '600' },
  input: { borderWidth: 1, borderRadius: 10, padding: 12 },
});
