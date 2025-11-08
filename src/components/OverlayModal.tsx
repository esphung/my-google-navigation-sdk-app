import React, { type ReactNode } from 'react';
import {
  View,
  Modal,
  Text,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';

interface OverlayModalProps {
  visible: boolean;
  closeOverlay: () => void;
  children: ReactNode;
}

const OverlayModal: React.FC<OverlayModalProps> = ({ visible, closeOverlay, children }) => {
  return (
    <Modal transparent={true} visible={visible} animationType="slide" onRequestClose={closeOverlay}>
      <TouchableWithoutFeedback onPress={closeOverlay}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              <ScrollView showsVerticalScrollIndicator={true} persistentScrollbar={true}>
                {children}
              </ScrollView>
              <TouchableOpacity onPress={closeOverlay} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: '60%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    padding: 20,
  },
  closeButton: {
    padding: 10,
    backgroundColor: '#dc3545',
    borderRadius: 5,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default OverlayModal;
