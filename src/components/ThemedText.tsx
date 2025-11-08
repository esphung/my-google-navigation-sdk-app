import { StyleSheet, Text, TextStyle, useColorScheme } from 'react-native';
import { colors } from '../styles/colors';

const textColors = {
  light: colors.light.text,
  dark: colors.dark.text,
};

const ThemedText = ({
  children,
  type = 'body',
  style,
}: {
  children: React.ReactNode;
  type?: 'header' | 'body';
  style?: TextStyle;
}) => {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <Text
      style={[{ color: textColors[isDarkMode ? 'dark' : 'light'].primary }, styles[type], style]}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  header: {
    fontWeight: 'bold',
    fontSize: 24,
  },
  body: {
    fontSize: 16,
  },
});

export default ThemedText;
