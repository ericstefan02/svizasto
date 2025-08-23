import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';

import './src/assets/style/global.css';
import Toast from 'react-native-toast-message';
import toastConfig from './src/components/common/ToastNotification';
import AnimatedBootSplashScreen from './src/screens/AnimatedBootSplashScreen';
import useCommonStore from './src/stores/useCommonStore';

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
        <AppNavigator />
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
