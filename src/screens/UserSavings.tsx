import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {useCallback, useEffect, useState} from 'react';
import {UserSavings as UserSavingsType} from '../interfaces';
import usePagination from '../hooks/usePagination';
import {ActivityIndicator, FlatList, ListRenderItem, View} from 'react-native';
import UserSavingsCard from '../components/User/UserSavingsCard';
import Ionicons from 'react-native-vector-icons/Ionicons';
import userServices from '../services/userServices';
import useUserStore from '../stores/useUserStore';
import {colors} from '../configs/colors';
import CustomText from '../components/common/CustomText';
import Button from '../components/common/Button';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import {formatPriceRSD} from '../utils';

const LIMIT = 20;

const UserSavings: React.FC = () => {
  const navigation = useCustomNavigation();
  const user = useUserStore(state => state.user);
  const [userSavings, setUserSavings] = useState<UserSavingsType[]>([]);

  const [weeklySavedAmount, setWeeklySavedAmount] = useState<number>(0);
  const [monthlySavedAmount, setMonthlySavedAmount] = useState<number>(0);
  const [yearlySavedAmount, setYearlySavedAmount] = useState<number>(0);

  const [loadingSavings, setLoadingSavings] = useState(false);

  const {page, setTotal, loading, setLoading, increasePageIfPossible, setPage} =
    usePagination({limit: LIMIT});

  const renderItem: ListRenderItem<UserSavingsType> = useCallback(({item}) => {
    return <UserSavingsCard holderClassName="mt-4" userSavings={item} />;
  }, []);

  useEffect(() => {
    const fetchWeeklySavedAmount = async () => {
      if (!user?.id) {
        return;
      }
      try {
        const response = await userServices.getWeeklySavings(user?.id);
        setWeeklySavedAmount(response);
      } catch (err) {
        console.log('Error while fetching weekly savings');
      }
    };

    const fetchMonthlySavings = async () => {
      if (!user?.id) {
        return;
      }
      try {
        const response = await userServices.getMonthlySavings(user?.id);
        setMonthlySavedAmount(response);
      } catch (err) {
        console.log('Error while fetching monthly savings');
      }
    };

    const fetchYearlySavings = async () => {
      if (!user?.id) {
        return;
      }
      try {
        const response = await userServices.getYearlysavings(user?.id);
        setYearlySavedAmount(response);
      } catch (err) {
        console.log('Error while fetching yearly savings');
      }
    };

    const fetchSavings = async () => {
      setLoadingSavings(true);
      const calls = [
        fetchWeeklySavedAmount(),
        fetchMonthlySavings(),
        fetchYearlySavings(),
      ];

      await Promise.all(calls);
      setLoadingSavings(false);
    };

    fetchSavings();
  }, [user?.id]);

  useEffect(() => {
    const fetchSavings = async () => {
      try {
        setLoading(true);
        const response = await userServices.getUserSavings(
          page,
          LIMIT,
          user?.id as string,
        );
        if (page === 1) {
          setUserSavings(response.userSavings);
        } else {
          setUserSavings(prevSavings => [
            ...prevSavings,
            ...response.userSavings,
          ]);
        }
        setTotal(response.total);
      } catch (err) {
        console.log('Error while fetching user savings', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSavings();
  }, [page, setLoading, setPage, setTotal, user?.id]);

  const renderEmptyList = () => {
    if (loading) {
      return null;
    }
    return (
      <View className="items-center justify-center gap-4">
        <Ionicons
          name="wallet-outline"
          color={colors.suplementary_500}
          size={116}
        />
        <CustomText className="text-suplementary-700 text-center font-semibold text-3xl">
          Još uvek nema uštede.
        </CustomText>
        <Button
          type="outlined"
          text="Pregledaj proizvode"
          onPress={() => {
            navigation.navigate('Categories');
          }}
        />
      </View>
    );
  };

  const renderHeader = () => {
    if (loadingSavings || !userSavings.length) {
      return null;
    }
    return (
      <View className="gap-3 my-4 px-2">
        <View className="flex-row items-center justify-between">
          <CustomText className="text-suplementary-700 font-medium">
            Nedeljna ušteda
          </CustomText>
          <CustomText className="text-xl font-bold text-suplementary-500 leading-tight">
            {formatPriceRSD(weeklySavedAmount)}
          </CustomText>
        </View>
        <View className="w-full h-px bg-suplementary-500/30" />
        <View className="flex-row items-center justify-between">
          <CustomText className="text-suplementary-700 font-medium">
            Mesečna ušteda
          </CustomText>
          <CustomText className="text-xl font-bold text-suplementary-500 leading-tight">
            {formatPriceRSD(monthlySavedAmount)}
          </CustomText>
        </View>
        <View className="w-full h-px bg-suplementary-500/30" />
        <View className="flex-row items-center justify-between">
          <CustomText className="text-suplementary-700font-medium">
            Godišnja ušteda
          </CustomText>
          <CustomText className="text-xl font-bold text-suplementary-500 leading-tight">
            {formatPriceRSD(yearlySavedAmount)}
          </CustomText>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar screenName="Pregled uštede" />
      <View className="flex-1 bg-neutral-50 rounded-t-3xl">
        <FlatList
          className="px-4 my-4"
          data={userSavings}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          onEndReached={increasePageIfPossible}
          showsVerticalScrollIndicator={false}
          contentContainerClassName={userSavings.length ? '' : 'my-auto'}
          ListEmptyComponent={renderEmptyList}
          ListHeaderComponent={renderHeader}
          ListFooterComponent={
            <>
              {loading && (
                <ActivityIndicator
                  className="my-4"
                  size="large"
                  color={colors.suplementary_500}
                />
              )}
            </>
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default UserSavings;
