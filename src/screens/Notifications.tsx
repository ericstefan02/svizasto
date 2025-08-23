import {FlatList, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {Notification} from '../interfaces';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../configs/colors.js';
import Button from '../components/common/Button';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import CustomText from '../components/common/CustomText';

const Notifications: React.FC = () => {
  const navigation = useCustomNavigation();

  const notifications: Notification[] = [];

  const renderListEmpty = () => {
    return (
      <View className="items-center justify-center gap-4">
        <Ionicons
          name="notifications-off-outline"
          color={colors.secondary_500}
          size={116}
        />
        <CustomText className="text-neutral-50 text-center font-semibold text-3xl">
          Nema notifikacija.
        </CustomText>
        <Button
          type="outlined"
          text="Nazad na početnu"
          onPress={() => {
            navigation.navigate('Home');
          }}
        />
      </View>
    );
  };

  const renderNotificationItem = () => {
    return <CustomText>Stojane</CustomText>;
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName="Notifikacije" />
      <FlatList
        data={notifications}
        className="px-4 my-4"
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerClassName={notifications.length ? '' : 'my-auto'}
        ListFooterComponent={renderListEmpty}
        renderItem={renderNotificationItem}
      />
    </SafeAreaView>
  );
};

export default Notifications;
