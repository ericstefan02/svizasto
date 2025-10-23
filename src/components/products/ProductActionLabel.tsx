/* eslint-disable react-native/no-inline-styles */
import {Image, StyleSheet, View} from 'react-native';
import {Product} from '../../interfaces';

interface ProductActionLabelProps {
  product: Product;
  size?: 'small' | 'large';
}

const ProductActionLabel: React.FC<ProductActionLabelProps> = ({
  product,
  size = 'small',
}) => {
  if (!product.onAction) {
    return null;
  }
  return (
    <View
      className={`absolute z-20 -top-6 ${
        size === 'large' ? '-left-[17px]' : '-left-4'
      }`}>
      <Image
        source={require('../../assets/img/action-label.png')}
        style={[
          style.actionLabelImage,
          {
            width: size === 'large' ? 120 : 90,
            height: size === 'large' ? 120 : 90,
          },
        ]}
      />
    </View>
  );
};

const style = StyleSheet.create({
  actionLabelImage: {
    resizeMode: 'contain',
  },
});
export default ProductActionLabel;
