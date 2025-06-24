import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomRoute} from '../hooks/useCustomRoute';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import Input from '../components/common/Input';
import {useCallback, useState} from 'react';
import {FlatList, ListRenderItem, View} from 'react-native';
import {Product} from '../interfaces';
import SearchProductCard from '../components/products/SearchProductCard';

const ProductsSearch: React.FC = () => {
  const route = useCustomRoute<'ProductsSearch'>();
  const category = route.params?.category;

  const [search, setSearch] = useState<string>('');

  const fakeProducts: Product[] = [
    {
      name: 'Zlatni Zalogaj - Dimljena  Slanina',
      price: 119.99,
      manufacturer: "Mesara 'Tradicija'",
      url: 'https://www.allrecipes.com/thmb/4YLSVKA3W7hWeb8f06Od2Oy3Rn0=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/158727-bacon-for-the-family-or-a-crowd-beauty-DDMFS-071-d1cd1e76787b4374b3d046d50b709c83.jpeg',
      description:
        'Domaća dimljena slanina, pažljivo pripremljena po tradicionalnoj recepturi. Idealna za doručak, predjelo ili kao dodatak kuvanim jelima. Bez aditiva i veštačkih boja, samo čisti ukus tradicije.',
      label: 'PLATINUM',
      unit: '100g',
    },
    {
      name: 'Sunčani Sok - 100% Ceđena Jabuka Jabuka Jabuka',
      price: 279.99,
      manufacturer: 'Voćni Raj d.o.o.',
      url: 'https://img.freepik.com/free-photo/front-view-fresh-apple-juice-with-fresh-apples-dark-drink-photo-color-cocktail-fruit_140725-92829.jpg',
      description:
        'Prirodni sok od najkvalitetnijih domaćih jabuka, ručno ceđen i pasterizovan. Bez dodatog šećera, vode ili konzervansa. Osvežavajući i pun vitamina, savršen za svaki deo dana.',
      label: 'GOLD',
      unit: '1l',
    },
    {
      name: 'Domaći Beli Sir - Krilatica',
      price: 849.99,
      manufacturer: "Mlekara 'Zlatiborski Pastir'",
      url: 'https://blog.wisconsincheeseman.com/wp-content/uploads/2022/10/sharp-cheddar-baby-swiss-1-edited-1536x1395.jpg.webp',
      description:
        'Tradicionalni beli sir pravljen od punomasnog kravljeg mleka sa padina Zlatibora. Blago slan i kremast, idealan za pite, salate ili kao namaz. Pravi ukus doma.',
      label: 'SILVER',
      unit: '1kg',
    },
    {
      name: "Sveža Jaja 'Srećna Koka'",
      price: 350,
      manufacturer: "Farma 'Naše Gnezdo'",
      url: 'https://cdn.britannica.com/94/151894-050-F72A5317/Brown-eggs.jpg?w=400&h=300&c=crop',
      description:
        'Deset svežih jaja slobodnih koka, klase A. Bogata proteinima i hranljivim materijama, idealna za svaku kuhinju. Direktno sa domaće farme.',
      label: 'BRONZE',
      unit: '10 komada',
    },
    {
      name: "Hleb 'Domaćinski' sa Semenkama",
      price: 180,
      manufacturer: "Pekara 'Zlatni Klas'",
      url: 'https://static01.nyt.com/images/2024/10/08/multimedia/13EATrex-LD-briocherex-blfk/13EATrex-LD-briocherex-blfk-jumbo.jpg',
      description:
        'Domaći pšenični hleb sa dodatkom suncokretovih i lanenih semenki. Hrskava korica i meka sredina. Idealan za sendviče i obroke.',
      label: null,
      unit: '500g',
    },
    {
      name: 'Mlevena Crvena Paprika',
      price: 120,
      manufacturer: 'Začin Plus',
      url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj6hKbUy5wEL5Y-bewQU3nAY3hv7UYAN7zvg&sg',
      description:
        'Kvalitetna mlevena crvena paprika, idealna za gulaše, paprikaše i začinjavanje jela. Intenzivne boje i arome.',
      label: null,
      unit: '80g',
    },
    {
      name: 'Kukuruzno Brašno',
      price: 90,
      manufacturer: "Mlin 'Zlatno Zrno'",
      url: 'https://whitworthbros.ltd.uk/wp-content/uploads/2021/07/MaizeFlour_1200x1200.jpeg',
      description:
        'Fino mleveno kukuruzno brašno, pogodno za proju, kačamak i palentu. Bez glutena.',
      label: null,
      unit: '1kg',
    },
  ];

  const renderItem: ListRenderItem<Product> = useCallback(({item, index}) => {
    return (
      <SearchProductCard holderClassName={index ? 'mt-4' : ''} product={item} />
    );
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName={category?.name || 'Svi proizvodi'} />
      <View className="flex-1">
        <Input
          value={search}
          onChangeText={setSearch}
          placeholder="Pretraži proizvode"
          appendIcon="search-outline"
          holderClassName="px-4 mt-2"
        />
        <FlatList
          className="px-4 my-4"
          data={fakeProducts}
          renderItem={renderItem}
          keyExtractor={item => item.name}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default ProductsSearch;
