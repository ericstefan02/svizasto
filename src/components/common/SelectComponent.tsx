import {StyleSheet, Text} from 'react-native';
import {View} from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors.js';
import {forwardRef} from 'react';

interface SelectComponentProps {
  data: any[];
  onSelect: (value: any) => void;
  selectText: string;
  itemTextKey: string;
  errorMessage?: string;
  marginTop?: number;
  onBlur?: () => void;
  onFocus?: () => void;
}

const SelectComponent = forwardRef<SelectDropdown, SelectComponentProps>(
  (
    {
      data,
      onSelect,
      selectText,
      itemTextKey,
      errorMessage = '',
      marginTop = 0,
      onBlur = () => {},
      onFocus = () => {},
    },
    ref,
  ) => {
    const styles = StyleSheet.create({
      dropdownMenu: {
        borderRadius: 4,
        marginTop: marginTop,
      },
    });

    return (
      <View className="w-full">
        <SelectDropdown
          ref={ref}
          data={data}
          onSelect={selectedItem => onSelect(selectedItem)}
          showsVerticalScrollIndicator={false}
          onBlur={onBlur}
          onFocus={onFocus}
          renderButton={(selectedItem, isOpened) => {
            return (
              <View
                className={`flex-row items-center justify-between border ${
                  errorMessage ? 'border-error' : 'border-secondary-500'
                }  rounded pl-[36px] pr-3 py-[16px]`}>
                <Text
                  className={`text-lg font-medium flex-1 ${
                    selectedItem ? 'text-neutral-50' : 'text-neutral-400'
                  }`}>
                  {selectedItem?.[itemTextKey] || selectText}
                </Text>
                <Ionicons
                  name={
                    isOpened ? 'chevron-up-outline' : 'chevron-down-outline'
                  }
                  color={colors.neutral_50}
                  size={24}
                />
              </View>
            );
          }}
          renderItem={(item, index, isSelected) => {
            return (
              <View
                className={` ${index === data.length - 1 ? '' : 'border-b'}   ${
                  isSelected ? 'bg-neutral-800' : 'bg-neutral-700'
                }
                border-neutral-50/20 py-4 flex-row items-center justify-between`}>
                <Text className="px-[36px] text-neutral-50 font-medium">
                  {item[itemTextKey]}
                </Text>
              </View>
            );
          }}
          dropdownStyle={styles.dropdownMenu}
        />
        {errorMessage && (
          <Text className="text-error ml-2 mt-0.5 font-medium">
            {errorMessage}
          </Text>
        )}
      </View>
    );
  },
);

export default SelectComponent;
