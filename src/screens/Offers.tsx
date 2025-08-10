import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../components/layout/HeaderBar';
import BottomNavigationBar from '../components/layout/BottomNavigationBar';

const Offers: React.FC = () => {
  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBar />
      <BottomNavigationBar activeTab="Offers" />
    </SafeAreaView>
  );
};

export default Offers;
