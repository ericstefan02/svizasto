import React, {useState} from 'react';
import {Image, Pressable, ScrollView, View} from 'react-native';
import CustomModal from './CustomModal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import CustomText from './CustomText';
import Button from './Button';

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
  disabled?: boolean;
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
  disabled = false,
}: CustomSelectModalProps<T>) => {
  const [areOptionsVisible, setAreOptionsVisible] = useState<boolean>(false);

  const handleItemPressed = (i: T) => {
    onSelect(i);
    setAreOptionsVisible(false);
  };

  const isThisSelectedItem = (item: T) => {
    return JSON.stringify(selectedValue) === JSON.stringify(item);
  };

  // TODO: prosiriti sa renderItem funkcijom

  return (
    <View>
      <Pressable
        className={`flex-row items-center justify-between gap-4 border w-full bg-suplementary-100 ${
          disabled && 'opacity-50'
        } ${
          errorMessage ? 'border-error' : 'border-suplementary-400'
        } rounded pl-6 pr-5 h-[54px]`}
        onPress={() => {
          if (!disabled) {
            setAreOptionsVisible(true);
          }
        }}>
        <View className="flex-row flex-1 items-center gap-3">
          <CustomText
            numberOfLines={1}
            className={`text-lg font-medium  ${
              selectedValue ? 'text-suplementary-700' : 'text-suplementary-500'
            }`}>
            {selectedValue
              ? typeof itemText === 'function'
                ? itemText(selectedValue)
                : String(selectedValue[itemText])
              : selectText}
          </CustomText>
          {itemIconKey &&
            selectedValue &&
            typeof selectedValue[itemIconKey] === 'string' && (
              <Ionicons
                name={selectedValue[itemIconKey]}
                color={colors.suplementary_700}
                size={24}
              />
            )}
        </View>
        {selectedValue && (
          <Pressable hitSlop={4} onPress={onClear}>
            <Ionicons
              name="close-circle"
              color={colors.suplementary_500}
              size={24}
            />
          </Pressable>
        )}
      </Pressable>
      {errorMessage && (
        <CustomText className="text-error ml-2 mt-0.5 font-medium">
          {errorMessage}
        </CustomText>
      )}
      <CustomModal
        title={modalTitle}
        isVisible={areOptionsVisible}
        onClose={() => {
          setAreOptionsVisible(false);
        }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View className={`${items.length ? 'gap-3' : 'gap-10'}`}>
            {items.length ? (
              items.map((i, index) => (
                <React.Fragment key={index}>
                  <Pressable
                    onPress={() => {
                      handleItemPressed(i);
                    }}
                    className={`flex-row items-center justify-between p-4 rounded-lg ${
                      isThisSelectedItem(i) && 'bg-suplementary-100'
                    }`}>
                    <CustomText
                      className={`${
                        isThisSelectedItem(i)
                          ? 'text-suplementay-700'
                          : 'text-suplementary-500'
                      } text-lg font-medium flex-1`}>
                      {typeof itemText === 'function'
                        ? itemText(i)
                        : String(i[itemText])}
                    </CustomText>
                    {itemPictureKey &&
                      typeof i[itemPictureKey] === 'string' && (
                        <Image source={{uri: i[itemPictureKey]}} />
                      )}
                    {itemIconKey && typeof i[itemIconKey] === 'string' && (
                      <Ionicons
                        name={i[itemIconKey]}
                        size={24}
                        color={colors.suplementary_500}
                      />
                    )}
                  </Pressable>
                  {index !== items.length - 1 && (
                    <View className="w-full h-px bg-suplementary-500/30" />
                  )}
                </React.Fragment>
              ))
            ) : (
              <CustomText className="text-suplementary-700 text-xl font-bold text-center">
                {itemsEmptyMessage}
              </CustomText>
            )}
          </View>
        </ScrollView>
        {additionalControlButtonText && (
          <View className="mt-4">
            <Button
              text={additionalControlButtonText}
              textSize="text-lg"
              rounded="rounded-md"
              paddingVertical="py-5"
              stretched={true}
              onPress={onAdditionalControlButtonPress}
            />
          </View>
        )}
      </CustomModal>
    </View>
  );
};

export default CustomSelectModal;
