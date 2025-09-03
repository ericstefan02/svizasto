import {ReactNode, useEffect, useRef, useState} from 'react';
import {Animated, Modal, Pressable, StyleSheet, View} from 'react-native';
import TitleText from './TitleText';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import {SafeAreaView} from 'react-native-safe-area-context';

interface CustomModalProps {
  isVisible: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  maxHeight?: string;
  backgroundColor?: string;
  modalType?: string;
  centeredContent?: boolean;
}

const CustomModal: React.FC<CustomModalProps> = ({
  isVisible,
  onClose,
  children,
  title = '',
  maxHeight = 'max-h-[680px]',
  backgroundColor = 'bg-neutral-50',
  centeredContent = false,
}) => {
  const [visible, setVisible] = useState<boolean>(isVisible);
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isVisible) {
      setVisible(true);
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }
  }, [isVisible, slideAnim]);

  if (!visible) {
    return;
  }

  const renderModalContent = () => (
    <Pressable onPress={onClose} style={styles.overlay}>
      <Pressable>
        <Animated.View
          className={`flex flex-col min-h-[200px] ${maxHeight} ${backgroundColor} px-8 py-6 rounded-t-3xl ${
            centeredContent && 'items-center justify-center'
          }`}
          style={{
            transform: [
              {
                translateY: slideAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [600, 0],
                }),
              },
            ],
          }}>
          {title && (
            <View className="h-10 flex mb-5 flex-row items-center justify-between">
              <TitleText text={title} />
              <Pressable onPress={onClose}>
                <Ionicons
                  name="close-outline"
                  size={24}
                  color={colors.neutral_50}
                />
              </Pressable>
            </View>
          )}
          {children}
        </Animated.View>
      </Pressable>
    </Pressable>
  );

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}>
      <SafeAreaView className="flex-1">{renderModalContent()}</SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
});

export default CustomModal;
