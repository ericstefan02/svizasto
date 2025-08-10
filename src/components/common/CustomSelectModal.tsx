import React, {useState} from 'react';
import {Image, Pressable, Text, View} from 'react-native';
import CustomModal from './CustomModal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';

type ItemTextSelector<T> = keyof T | ((item: T) => string);

interface CustomSelectModalProps<T> {
  items: T[];
  itemText: ItemTextSelector<T>;
  selectedValue: T | null;
  onSelect: (item: T) => void;
  onClear: () => void;
  selectText?: string;
  modalTitle?: string;
  itemIconKey?: keyof T;
  itemPictureKey?: keyof T;
  itemsEmptyMessage?: string;
  errorMessage?: string;
  additionalControlButtonText?: string;
  onAdditionalControlButtonPress?: () => void;
}

const CustomSelectModal = <T,>({
  items,
  itemText,
  selectedValue,
  onSelect,
  onClear,
  selectText = 'Izaberite',
  modalTitle = 'Opcije',
  itemIconKey = undefined,
  itemPictureKey = undefined,
  itemsEmptyMessage = 'Nema dostupnih opcija',
  errorMessage = '',
  additionalControlButtonText = '',
  onAdditionalControlButtonPress = () => {},
}: CustomSelectModalProps<T>) => {
  const [areOptionsVisible, setAreOptionsVisible] = useState<boolean>(false);

  const handleItemPressed = (i: T) => {
    onSelect(i);
    setAreOptionsVisible(false);
  };

  const isThisSelectedItem = (item: T) => {
    return JSON.stringify(selectedValue) === JSON.stringify(item);
  };

  return (
    <View>
      <Pressable
        className={`flex-row items-center justify-between gap-4 border w-full ${
          errorMessage ? 'border-error' : 'border-secondary-500'
        } rounded pl-10 pr-9 h-16`}
        onPress={() => {
          setAreOptionsVisible(true);
        }}>
        <View className="flex-row flex-1 items-center gap-3">
          <Text
            numberOfLines={1}
            className={`text-lg font-medium  ${
              selectedValue ? 'text-neutral-50' : 'text-neutral-400'
            }`}>
            {selectedValue
              ? typeof itemText === 'function'
                ? itemText(selectedValue)
                : String(selectedValue[itemText])
              : selectText}
          </Text>
          {itemIconKey &&
            selectedValue &&
            typeof selectedValue[itemIconKey] === 'string' && (
              <Ionicons
                name={selectedValue[itemIconKey]}
                color={colors.neutral_50}
                size={24}
              />
            )}
        </View>
        {selectedValue && (
          <Pressable hitSlop={4} onPress={onClear}>
            <Ionicons
              name="close-circle"
              color={colors.secondary_500}
              size={24}
            />
          </Pressable>
        )}
      </Pressable>
      {errorMessage && (
        <Text className="text-error ml-2 mt-0.5 font-medium">
          {errorMessage}
        </Text>
      )}
      <CustomModal
        title={modalTitle}
        isVisible={areOptionsVisible}
        onClose={() => {
          setAreOptionsVisible(false);
        }}>
        <View className={`${items.length ? 'gap-3' : 'gap-10'}`}>
          {items.length ? (
            items.map((i, index) => (
              <React.Fragment key={index}>
                <Pressable
                  onPress={() => {
                    handleItemPressed(i);
                  }}
                  className={`flex-row items-center justify-between px-6 py-4 rounded-lg ${
                    isThisSelectedItem(i) && 'bg-primary-900'
                  }`}>
                  <Text
                    className={`${
                      isThisSelectedItem(i)
                        ? 'text-neutral-50'
                        : 'text-secondary-500'
                    } text-lg font-medium flex-1`}>
                    {typeof itemText === 'function'
                      ? itemText(i)
                      : String(i[itemText])}
                  </Text>
                  {itemPictureKey && typeof i[itemPictureKey] === 'string' && (
                    <Image source={{uri: i[itemPictureKey]}} />
                  )}
                  {itemIconKey && typeof i[itemIconKey] === 'string' && (
                    <Ionicons
                      name={i[itemIconKey]}
                      size={24}
                      color={colors.neutral_50}
                    />
                  )}
                </Pressable>
                {index !== items.length - 1 && (
                  <View className="w-full h-px bg-primary-50/30" />
                )}
              </React.Fragment>
            ))
          ) : (
            <Text className="text-neutral-50 text-xl font-bold text-center">
              {itemsEmptyMessage}
            </Text>
          )}
          {additionalControlButtonText && (
            <Pressable
              onPress={onAdditionalControlButtonPress}
              className="py-4 rounded-lg bg-secondary-500 items-center justify-center">
              <Text className="font-medium text-lg">
                {additionalControlButtonText}
              </Text>
            </Pressable>
          )}
        </View>
      </CustomModal>
    </View>
  );
};

export default CustomSelectModal;
