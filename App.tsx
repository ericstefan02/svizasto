import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';

import './src/assets/style/global.css';
import Toast from 'react-native-toast-message';
import toastConfig from './src/components/common/ToastNotification';

const App = () => {
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <AppNavigator />
        <Toast config={toastConfig as any} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
