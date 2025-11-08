import { useColorScheme, StatusBar } from 'react-native';

function ThemedStatusBar() {
  const isDarkMode = useColorScheme() === 'dark';
  return <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />;
}

export default ThemedStatusBar;
