import { Button, StyleSheet } from 'react-native';
import ThemedScreen from '../components/ThemedScreen';
import ThemedText from '../components/ThemedText';
import { useNavigation } from '@react-navigation/native';

const BulletPoint = ({ text }: { text: string }) => (
  <ThemedText style={styles.text}>• {text}</ThemedText>
);

const RequiredScreen = ({
  isGrantedPermissions,
  onPressRequestPermissions,
  status,
}: {
  isGrantedPermissions: boolean;
  onPressRequestPermissions: () => void;
  status?: string;
}) => {
  const { goBack } = useNavigation();
  return (
    <ThemedScreen
      title="Setup Required"
      contentContainerStyle={styles.container}
      onPressBack={goBack}
    >
      {!isGrantedPermissions ? (
        <>
          <ThemedText style={styles.text}>
            Location permissions are required to use the navigation features. Please enable location
            permissions in your device settings.
          </ThemedText>
          <Button title="Request Location Permissions" onPress={onPressRequestPermissions} />
        </>
      ) : (
        <BulletPoint text="Location permissions granted." />
      )}
      <ThemedText style={styles.text}>Current Permission Status: {status || 'Unknown'}</ThemedText>
    </ThemedScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 16,
  },
  text: {
    textAlign: 'center',
  },
});

export default RequiredScreen;
