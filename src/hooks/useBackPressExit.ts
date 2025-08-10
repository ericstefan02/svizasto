import {useFocusEffect, useNavigationState} from '@react-navigation/native';
import React from 'react';
import {Alert, BackHandler} from 'react-native';

export const useBackPressExit = () => {
  const navState = useNavigationState(state => state);

  useFocusEffect(
    React.useCallback(() => {
      const backAction = () => {
        if (navState.index) {
          return false;
        } else {
          Alert.alert(
            'Potvrda',
            'Da li ste sigurni da želite da zatvorite aplikaciju?',
            [
              {
                text: 'Da',
                onPress: () => {
                  BackHandler.exitApp();
                },
              },
              {
                text: 'Ne',
                onPress: () => null,
                style: 'cancel',
              },
            ],
            {
              cancelable: true,
            },
          );
          return true;
        }
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => {
        backHandler.remove();
      };
    }, [navState.index]),
  );
};
