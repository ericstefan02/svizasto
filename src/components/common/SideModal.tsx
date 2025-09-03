import {useEffect, useRef, useState} from 'react';
import {Animated, Modal, Pressable, StyleSheet} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';

interface SideModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const SideModal: React.FC<SideModalProps> = ({isOpen, onClose, children}) => {
  const slideAnim = useRef(new Animated.Value(-296)).current;

  //   mora se napraviti novi state da bi animacija bila potpuna, ne moze samo preko prop-a
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
      setVisible(true);
    } else {
      Animated.timing(slideAnim, {
        toValue: -296,
        duration: 500,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }
  }, [slideAnim, isOpen]);

  return (
    <Modal
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
      animationType="fade">
      <SafeAreaView className="flex-1">
        <Pressable onPress={onClose} style={styles.overlay}>
          <Animated.View
            style={[
              styles.dialogContainer,
              {transform: [{translateX: slideAnim}]},
            ]}>
            <Pressable className="h-full p-8 bg-suplementary-100">
              {children}
            </Pressable>
          </Animated.View>
        </Pressable>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(1, 1, 1, 0.3)',
    height: '100%',
  },
  dialogContainer: {
    width: 296,
    flex: 1,
    height: '100%',
  },
});

export default SideModal;
