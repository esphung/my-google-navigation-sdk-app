import { useMemo } from 'react';
import type { ViewStyle } from 'react-native';
import { ScrollView, StyleSheet, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../styles/colors';
import ThemedHeader from './ThemedHeader';

function ThemedScreen({
  title,
  children,
  contentContainerStyle,
  isScrollView,
  onPressBack,
}: {
  title?: string;
  children?: React.ReactNode;
  contentContainerStyle?: ViewStyle;
  isScrollView?: boolean;
  onPressBack?: () => void;
}) {
  const isDarkMode = useColorScheme() === 'dark';
  const insets = useSafeAreaInsets();
  const ContentComponent = isScrollView ? ScrollView : View;
  const contentStyleProps = useMemo(
    () =>
      isScrollView
        ? {
            contentContainerStyle: [styles.content, contentContainerStyle],
          }
        : {
            style: [styles.content, contentContainerStyle],
          },
    [isScrollView, contentContainerStyle],
  );
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? colors.dark.background : colors.light.background },
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <View style={styles.header}>
        <ThemedHeader title={title} onPressBack={onPressBack} />
      </View>
      <ContentComponent {...contentStyleProps}>{children}</ContentComponent>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  header: {
    height: 40,
  },
});

export default ThemedScreen;
