import {Dimensions, Image, Pressable, ScrollView, View} from 'react-native';
import {useCustomRoute} from '../hooks/useCustomRoute';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import ProductCartControl from '../components/products/ProductCartControl';
import CustomText from '../components/common/CustomText';
import Ionicon from 'react-native-vector-icons/Ionicons';
import useCartStore from '../stores/useCartStore';
import {colors} from '../configs/colors';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import {useCallback, useEffect, useRef, useState} from 'react';
import Button from '../components/common/Button';
import CustomModal from '../components/common/CustomModal';
import ProductNutriScore from '../components/products/ProductNutriScore';

const SingleProduct: React.FC = () => {
  const route = useCustomRoute<'SingleProduct'>();
  const products = useCartStore(state => state.products);
  const product = route.params.product;
  const navigation = useCustomNavigation();

  const [showRetailPriceDialog, setShowRetailPriceDialog] = useState(false);
  const [imageHeight, setImageHeight] = useState(320);
  const screenWidth = Dimensions.get('window').width;
  const imageWidth = screenWidth * 0.8;

  const [isNutriScoreVisible, setIsNutriScoreVisible] = useState(false);

  const scrollViewRef = useRef<ScrollView>(null);
  const nutriScoreRef = useRef<View>(null);

  const checkNutriScoreVisibility = useCallback(() => {
    if (!nutriScoreRef.current) {
      return;
    }

    nutriScoreRef.current.measure((x, y, width, height, pageX, pageY) => {
      const windowHeight = Dimensions.get('window').height;
      const elementVisibleBottom = pageY + height;
      const isVisible =
        elementVisibleBottom < windowHeight && pageY + height + 72 > 0;

      if (isVisible !== isNutriScoreVisible) {
        setIsNutriScoreVisible(isVisible);
      }
    });
  }, [isNutriScoreVisible]);

  const handleScroll = () => {
    checkNutriScoreVisibility();
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkNutriScoreVisibility();
    }, 100);

    return () => clearTimeout(timer);
  }, [product.nutriScore, checkNutriScoreVisibility]);

  useEffect(() => {
    if (product.picture) {
      Image.getSize(
        product.picture,
        (width, height) => {
          const calculatedHeight = (imageWidth / width) * height;
          setImageHeight(calculatedHeight);
        },
        error => {
          console.error("Couldn't get image size: ", error);
        },
      );
    }
  }, [product.picture, imageWidth]);

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100 relative">
      <HeaderBasicBar screenName={product.name} />
      <ScrollView
        ref={scrollViewRef}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        className="px-6 bg-neutral-50 pt-6 rounded-t-3xl"
        showsVerticalScrollIndicator={false}>
        <Image
          source={{uri: product.picture}}
          style={{
            width: imageWidth,
            height: imageHeight,
          }}
          className="rounded-lg mx-auto"
        />
        <View className="mt-4 mb-10 gap-3">
          <CustomText className="text-suplementary-700 font-bold text-3xl leading-tight">
            {product.name}
          </CustomText>
          <CustomText className="text-suplementary-700 font-medium text-xl">
            {product.supplier.name}
          </CustomText>
          <CustomText className="text-suplementary-700 font-medium">
            {product.weight} {product.unit}
          </CustomText>
          <View className="bg-suplementary-100 rounded-3xl gap-4 py-6">
            <View className="justify-between items-center gap-2">
              <CustomText className="leading-tight text-lg text-suplementary-700 font-medium">
                Cena za članove
              </CustomText>
              <View className="px-5 py-2 bg-suplementary-500 rounded-full">
                <CustomText className="text-neutral-50 text-3xl font-black leading-tight">
                  {product.price}{' '}
                  <CustomText className="text-neutral-50 text-lg font-medium">
                    RSD
                  </CustomText>
                </CustomText>
              </View>
            </View>
            <View className="items-center justify-between gap-2">
              <CustomText className="text-2xl font-semibold text-suplementary-700">
                <CustomText className="text-base">MP cena: </CustomText>
                {product.marketPrice}{' '}
                <CustomText className="text-base font-medium">RSD</CustomText>{' '}
              </CustomText>
              <Button
                text="Šta je MP cena?"
                type="outlined"
                onPress={() => {
                  setShowRetailPriceDialog(true);
                }}
              />
            </View>
          </View>
          <CustomText className="text-suplementary-700 text-lg font-medium">
            {product.info}
          </CustomText>
          {!!product.nutriScore && (
            <View ref={nutriScoreRef}>
              <ProductNutriScore
                product={product}
                isVisible={isNutriScoreVisible}
              />
            </View>
          )}
        </View>
      </ScrollView>
      <View className="h-[72px] bg-suplementary-100 mt-auto w-full flex flex-row gap-6 justify-center items-center">
        {!!products.length && (
          <Pressable
            className="flex-row items-center gap-2"
            onPress={() => {
              navigation.navigate('Cart');
            }}>
            <Ionicon
              size={20}
              name="bag-handle-outline"
              color={colors.suplementary_500}
            />
            <CustomText className="text-suplementary-500 font-medium leading-tight">
              Moja korpa ({products.length})
            </CustomText>
          </Pressable>
        )}
        <ProductCartControl
          textVariant={true}
          product={product}
          theme="light"
        />
      </View>
      <CustomModal
        isVisible={showRetailPriceDialog}
        onClose={() => {
          setShowRetailPriceDialog(false);
        }}
        centeredContent={true}
        title="Šta je maloprodajna cena?">
        <CustomText className="text-center text-suplementary-700 font-medium">
          Maloprodajna cena se odnosi na kupce van našeg udruženja. Članovi,
          registrovani na aplikaciji, kupuju sve proizvode po nabavnoj ceni, bez
          trgovinske marže. Iako je maloprodajna cena sa maržom, i dalje je
          povoljnija od drugih na tržištu.
        </CustomText>
      </CustomModal>
    </SafeAreaView>
  );
};

export default SingleProduct;
