import { useIsFocused, useNavigation } from '@react-navigation/native';
import { View, Button, StyleSheet } from 'react-native';
import { StackNavigation } from '../navigators/RootStack';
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
  container: {
    flex: 1,
    alignItems: 'center',
  },
  buttonContainer: {
    width: '80%',
    marginVertical: 8,
    gap: 10,
  },
});

export default HomeScreenComponent;
