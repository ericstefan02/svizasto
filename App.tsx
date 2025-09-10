import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import './src/assets/style/global.css';
import Toast from 'react-native-toast-message';
import toastConfig from './src/components/common/ToastNotification';
import AnimatedBootSplashScreen from './src/screens/AnimatedBootSplashScreen';
import useCommonStore from './src/stores/useCommonStore';
import AppVersionHandler from './src/components/appVersion/AppVersionHandler';
import NetworkErrorModal from './src/components/common/NetworkErrorModal';

const App = () => {
  const showBootSplashScreen = useCommonStore(
    state => state.showBootSplashScreen,
  );
  const setShowBootSplashScreen = useCommonStore(
    state => state.setShowBootSplashScreen,
  );

  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <AppVersionHandler />
        <NetworkErrorModal />
        {showBootSplashScreen && (
          <AnimatedBootSplashScreen
            onAnimationEnd={() => {
              setShowBootSplashScreen(false);
            }}
          />
        )}
        <Toast config={toastConfig as any} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
