import { StyleSheet, TouchableOpacity, View } from 'react-native';
import ThemedText from './ThemedText';
import { useCallback } from 'react';

function ThemedHeader({ title, onPressBack }: { title?: string; onPressBack?: () => void }) {
  const onPressLeftPanel = useCallback(() => {
    if (onPressBack) {
      onPressBack();
    }
  }, [onPressBack]);

  const leftPanelIcon = onPressBack ? 'Back' : '';

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity style={styles.endPanel} onPress={onPressLeftPanel}>
          <ThemedText>{leftPanelIcon}</ThemedText>
        </TouchableOpacity>
        <View style={styles.middlePanel}>
          <ThemedText type="header">{title}</ThemedText>
        </View>
        <View style={styles.endPanel} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  endPanel: {
    flexBasis: 80,
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  middlePanel: {
    flex: 1,
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});

export default ThemedHeader;
