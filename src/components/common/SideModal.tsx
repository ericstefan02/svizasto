import {useEffect, useRef, useState} from 'react';
import {Animated, Dimensions, Modal, Pressable, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

type Direction = 'LEFT' | 'RIGHT';

interface SideModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  direction?: Direction;
  fullWidth?: boolean;
}

const MODAL_WIDTH = 296;
const {width: SCREEN_WIDTH} = Dimensions.get('window');

const SideModal: React.FC<SideModalProps> = ({
  isOpen,
  onClose,
  children,
  direction = 'LEFT',
  fullWidth = false,
}) => {
  const currentModalWidth = fullWidth ? SCREEN_WIDTH : MODAL_WIDTH;

  const initialValue = direction === 'LEFT' ? -currentModalWidth : SCREEN_WIDTH;

  const slideAnim = useRef(new Animated.Value(initialValue)).current;

  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    const toValue = 0;

    const hiddenValue =
      direction === 'LEFT' ? -currentModalWidth : SCREEN_WIDTH;

    if (isOpen) {
      Animated.timing(slideAnim, {
        toValue: toValue,
        duration: 500,
        useNativeDriver: true,
      }).start();
      setVisible(true);
    } else {
      Animated.timing(slideAnim, {
        toValue: hiddenValue,
        duration: 500,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }
  }, [slideAnim, isOpen, direction, currentModalWidth]); // currentModalWidth dodat kao zavisnost

  const dialogStyles = [
    styles.dialogContainer,
    direction === 'RIGHT' && styles.rightModal,
    {
      width: currentModalWidth,
      transform: [{translateX: slideAnim}],
    },
  ];

  return (
    <Modal
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
      animationType="fade">
      <SafeAreaView className="flex-1">
        <Pressable onPress={onClose} style={styles.overlay}>
          <Animated.View style={dialogStyles}>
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
    height: '100%',
  },
  rightModal: {
    right: 0,
    position: 'absolute',
  },
});

export default SideModal;
