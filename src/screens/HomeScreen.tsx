import { useIsFocused, useNavigation } from '@react-navigation/native';
import { View, Button, StyleSheet } from 'react-native';
import type { StackNavigation } from '../navigators/RootStack';
import ThemedScreen from '../components/ThemedScreen';

const HomeScreenComponent = () => {
  const { navigate } = useNavigation<StackNavigation>();
  const isFocused = useIsFocused();

  return (
    <ThemedScreen contentContainerStyle={styles.container} title="Home Screen">
      <View style={styles.buttonContainer}>
        <Button title="Navigation" onPress={() => isFocused && navigate('Navigation')} />
        <Button title="Multiple Maps" onPress={() => isFocused && navigate('Multiple maps')} />
        <Button
          color="grey"
          title="Integration Tests"
          testID="integration_tests_button"
          onPress={() => isFocused && navigate('Integration tests')}
        />
      </View>
    </ThemedScreen>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    gap: 10,
    marginVertical: 8,
    width: '80%',
  },
  container: {
    alignItems: 'center',
    flex: 1,
  },
});

export default HomeScreenComponent;
