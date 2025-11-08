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
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  endPanel: {
    alignItems: 'center',
    flexBasis: 80,
    height: '100%',
    justifyContent: 'center',
    width: '100%',
  },
  middlePanel: {
    alignItems: 'center',
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    width: '100%',
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
  },
});

export default ThemedHeader;
