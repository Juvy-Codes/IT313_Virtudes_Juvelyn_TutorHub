import { StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '@/components/PrimaryButton';
import { useTheme } from '@/context/ThemeContext';

type Props = {
  checkedIn: boolean;
  checkingIn: boolean;
  cancelling: boolean;
  hasReminder: boolean;
  message: string;
  checkIn: () => void;
  toggleReminder: () => void;
  confirmCancel: () => void;
};

export default function BookingActions(props: Props) {
  const { colors } = useTheme();
  return (
    <View style={styles.wrap}>
      <PrimaryButton
        title={props.checkedIn ? 'Checked in' : 'Check in'}
        onPress={props.checkIn}
        disabled={props.checkedIn}
        loading={props.checkingIn}
      />
      <PrimaryButton
        title={props.hasReminder ? 'Cancel reminder' : 'Remind me'}
        variant="outline"
        onPress={props.toggleReminder}
      />
      {!!props.message && <Text style={{ color: colors.text }}>{props.message}</Text>}
      <PrimaryButton
        title="Cancel booking"
        variant="danger"
        onPress={props.confirmCancel}
        loading={props.cancelling}
      />
    </View>
  );
}

const styles = StyleSheet.create({ wrap: { gap: 8 } });
