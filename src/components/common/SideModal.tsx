import {useEffect, useRef, useState} from 'react';
import {Animated, Dimensions, Modal, Pressable, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

type Direction = 'LEFT' | 'RIGHT';

interface SideModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  direction?: Direction;
}

const MODAL_WIDTH = 296;
const {width: SCREEN_WIDTH} = Dimensions.get('window');

const SideModal: React.FC<SideModalProps> = ({
  isOpen,
  onClose,
  children,
  direction = 'LEFT',
}) => {
  const initialValue = direction === 'LEFT' ? -MODAL_WIDTH : SCREEN_WIDTH;
  const slideAnim = useRef(new Animated.Value(initialValue)).current;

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
        toValue: direction === 'LEFT' ? -MODAL_WIDTH : SCREEN_WIDTH,
        duration: 500,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }
  }, [slideAnim, isOpen, direction]);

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
              direction === 'RIGHT' && styles.rightModal,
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
    width: MODAL_WIDTH,
    height: '100%',
  },
  rightModal: {
    right: 0,
    position: 'absolute',
  },
});

export default SideModal;
