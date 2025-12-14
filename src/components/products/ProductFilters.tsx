import {Pressable, ScrollView, View} from 'react-native';
import SideModal from '../common/SideModal';
import TitleText from '../common/TitleText';
import Button from '../common/Button';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import {useEffect, useState} from 'react';
import {Manufacturer, ProductSearchFilters} from '../../interfaces';
import manufacturersServices from '../../services/manufacturersServices';
import CustomSelectModal from '../common/CustomSelectModal';
import ProductPriceSlider from './ProductPriceSlider';

interface ProductFiltersProps {
  categoryId: number | undefined;
  supplierId: number | undefined;
  isModalVisible: boolean;
  minPriceProp: number;
  maxPriceProp: number;
  onModalClose: () => void;
  onApplyFilters: (filters: ProductSearchFilters) => void;
  onResetFilters: () => void;
  loading: boolean;
}

const ProductsFilters: React.FC<ProductFiltersProps> = ({
  categoryId,
  supplierId,
  isModalVisible,
  minPriceProp,
  maxPriceProp,
  onModalClose,
  onApplyFilters,
  onResetFilters,
  loading,
}) => {
  // razlog iz koga postoje 2 state-a, jedan ovde a drugi u samoj komponenti ProductsSearch jeste da bi se omogućila pretraga na press primeni filtere dugmeta, a ne da se prati svaka promena vrednosti, jer bi to bilo reaktivno i povećalo broj poziva servisa
  const [manufacturer, setManufacturer] = useState<Manufacturer | null>(null);
  const [filtersManufacturers, setFiltersManufacturers] = useState<
    Manufacturer[]
  >([]);
  const [minPrice, setMinPrice] = useState(minPriceProp);
  const [maxPrice, setMaxPrice] = useState(maxPriceProp);

  useEffect(() => {
    setMinPrice(minPriceProp);
    setMaxPrice(maxPriceProp);
  }, [minPriceProp, maxPriceProp]);

  const areFiltersApplied = () => {
    return (
      manufacturer !== null ||
      minPrice !== minPriceProp ||
      maxPrice !== maxPriceProp
    );
  };

  useEffect(() => {
    const fetchManufacturers = async () => {
      let manufacturers: Manufacturer[];
      if (categoryId) {
        manufacturers = await manufacturersServices.getManufacturerByCategoryId(
          categoryId,
        );
      } else {
        manufacturers = await manufacturersServices.getAllManufacturers();
      }
      setFiltersManufacturers(manufacturers);
    };
    fetchManufacturers();
  }, [categoryId]);

  useEffect(() => {
    if (supplierId && filtersManufacturers.length) {
      const supplierToPreselect = filtersManufacturers.find(
        m => m.id === supplierId,
      );
      if (supplierToPreselect) {
        setManufacturer(supplierToPreselect);
      }
    }
  }, [supplierId, filtersManufacturers]);

  const handleResetFilters = () => {
    setMinPrice(minPriceProp);
    setMaxPrice(maxPriceProp);
    setManufacturer(null);
    onResetFilters();
  };

  const handleRangeChanged = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  return (
    <SideModal
      isOpen={isModalVisible}
      onClose={onModalClose}
      direction="RIGHT"
      fullWidth={true}>
      <View className="gap-8 h-full">
        <View className="flex-row justify-between items-center">
          <TitleText
            text="Filteri"
            textClassName="text-suplementary-700 text-lg font-semibold"
          />
          <Pressable hitSlop={6} onPress={onModalClose}>
            <Ionicons
              name="close-outline"
              size={24}
              color={colors.suplementary_500}
            />
          </Pressable>
        </View>
        <ScrollView>
          <View className="gap-6">
            <CustomSelectModal
              selectText="Izaberite proizvođača"
              items={filtersManufacturers}
              itemText={(item: any) => item.name}
              onSelect={item => {
                setManufacturer(item);
              }}
              onClear={() => {
                setManufacturer(null);
              }}
              selectedValue={manufacturer}
              modalTitle="Proizvođači"
            />
            <ProductPriceSlider
              min={minPriceProp}
              max={maxPriceProp}
              low={minPrice}
              high={maxPrice}
              onRangeChanged={handleRangeChanged}
            />
          </View>
        </ScrollView>
        <View className="mt-auto flex-row items-center gap-4">
          {areFiltersApplied() && (
            <Button
              text="Resetuj"
              type="outlined"
              textSize="text-lg"
              paddingVertical="py-[16]"
              rounded="rounded-md"
              onPress={() => {
                handleResetFilters();
              }}
            />
          )}
          <View className="flex-1">
            <Button
              text="Primeni filtere"
              textSize="text-lg"
              rounded="rounded-md"
              paddingVertical="py-5"
              stretched={true}
              isLoading={loading}
              onPress={() => {
                onApplyFilters({
                  manufacturer,
                  maxPrice,
                  minPrice,
                });
              }}
            />
          </View>
        </View>
      </View>
    </SideModal>
  );
};

export default ProductsFilters;
