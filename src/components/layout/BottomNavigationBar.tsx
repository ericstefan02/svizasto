import {View} from 'react-native';
import BottomNavigationTab from './BottomNavigationTab';
import {BottomNavigationTab as BottomNavigationTabType} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

interface BottomNavigationBarProps {
  activeTab: string;
}

const tabs: BottomNavigationTabType[] = [
  {
    text: 'Početna',
    icon: 'home-outline',
    screen: 'Home',
  },
  {
    text: 'Proizvodi',
    icon: 'restaurant-outline',
    screen: 'Categories',
  },
  {
    text: 'Ponuda',
    icon: 'gift-outline',
    screen: 'Offers',
  },
  {
    text: 'Zajednica',
    icon: 'people-outline',
    screen: 'Community',
  },
];

const BottomNavigationBar: React.FC<BottomNavigationBarProps> = ({
  activeTab,
}) => {
  const navigation = useCustomNavigation();

  const handleTabPress = (tabScreen: any) => {
    navigation.navigate(tabScreen);
  };

  return (
    <View className="w-full h-[72px] bg-suplementary-100 mt-auto items-center flex-row justify-evenly">
      {tabs &&
        tabs.map(tab => (
          <BottomNavigationTab
            key={tab.screen}
            tab={tab}
            isActive={activeTab === tab.screen}
            onPress={() => handleTabPress(tab.screen)}
          />
        ))}
    </View>
  );
};

export default BottomNavigationBar;
