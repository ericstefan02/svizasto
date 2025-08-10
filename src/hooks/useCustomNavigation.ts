import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useMemo, useRef} from 'react';
import {RootStackParamList} from '../navigation/AppNavigator';

const NAVIGATION_DEBOUNCE_INTERVAL = 500;

export const useCustomNavigation = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const lastPressTime = useRef<number>(0);

  const debouncedNavigation = useMemo(() => {
    const originalNavigation = navigation;

    type NavigateType = typeof originalNavigation.navigate;

    const navigate: NavigateType = (...args) => {
      if (shouldIgnoreNavigation()) {
        return;
      }
      originalNavigation.navigate(...(args as any));
    };

    type PushType = typeof originalNavigation.push;
    const push: PushType = (...args) => {
      if (shouldIgnoreNavigation()) {
        return;
      }
      originalNavigation.push(...args);
    };

    type ReplaceType = typeof originalNavigation.replace;
    const replace: ReplaceType = (...args) => {
      if (shouldIgnoreNavigation()) {
        return;
      }
      originalNavigation.replace(...args);
    };

    const shouldIgnoreNavigation = () => {
      const currentTime = Date.now();
      if (currentTime - lastPressTime.current < NAVIGATION_DEBOUNCE_INTERVAL) {
        return true;
      }
      lastPressTime.current = currentTime;
      return false;
    };

    return {
      ...originalNavigation,
      navigate,
      push,
      replace,
    };
  }, [navigation]);

  return debouncedNavigation;
};
