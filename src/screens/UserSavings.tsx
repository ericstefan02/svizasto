import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {useCallback, useEffect, useState} from 'react';
import {UserSavings as UserSavingsType} from '../interfaces';
import usePagination from '../hooks/usePagination';
import {ActivityIndicator, FlatList, ListRenderItem, View} from 'react-native';
import UserSavingsCard from '../components/User/UserSavingsCard';
import userServices from '../services/userServices';
import useUserStore from '../stores/useUserStore';
import {colors} from '../configs/colors';
import CustomText from '../components/common/CustomText';

const LIMIT = 20;

const UserSavings: React.FC = () => {
  const user = useUserStore(state => state.user);
  const [userSavings, setUserSavings] = useState<UserSavingsType[]>([]);

  const {page, setTotal, loading, setLoading, increasePageIfPossible, setPage} =
    usePagination({limit: LIMIT});

  const renderItem: ListRenderItem<UserSavingsType> = useCallback(
    ({item, index}) => {
      return (
        <UserSavingsCard
          holderClassName={index ? 'mt-4' : ''}
          userSavings={item}
        />
      );
    },
    [],
  );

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
      <View>
        <CustomText>Prazno</CustomText>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName="Pregled uštede" />
      <FlatList
        className="px-4 py-4"
        data={userSavings}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        onEndReached={increasePageIfPossible}
        showsVerticalScrollIndicator={false}
        contentContainerClassName={userSavings.length ? '' : 'my-auto'}
        ListEmptyComponent={renderEmptyList}
        ListFooterComponent={
          <>
            {loading && (
              <ActivityIndicator
                className="my-4"
                size="large"
                color={colors.secondary_500}
              />
            )}
          </>
        }
      />
    </SafeAreaView>
  );
};

export default UserSavings;
