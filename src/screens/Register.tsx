/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import Ionicon from 'react-native-vector-icons/Ionicons';

import BottomFixedButton from '../components/common/BottomFixedButton';
import {useEffect, useState} from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from 'react-native';
import Input from '../components/common/Input';
import {colors} from '../configs/colors';
import Button from '../components/common/Button';
import {Organization} from '../interfaces';
import SelectComponent from '../components/common/SelectComponent';

const Login: React.FC = () => {
  const navigation = useCustomNavigation();

  const [loading, setLoading] = useState<boolean>(false);

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [isPasswordHidden, setIsPasswordHidden] = useState<boolean>(true);
  const [isConfirmPasswordHiddent, setIsConfirmPasswordHidden] =
    useState<boolean>(true);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [registerNumber, setRegisterNumber] = useState<string>('');
  const [readPrivacyPolicy, setReadPrivacyPolicy] = useState<boolean>(false);

  const organizations: Organization[] = [
    {
      name: 'Udruženje penzionerski servis',
    },
    {
      name: 'Nezavisni sindikat policije',
    },
    {
      name: 'Policijski sindikat Srbije',
    },
  ];

  const login = () => {
    setLoading(true);
    setTimeout(() => {
      navigation.navigate('Home');
      setLoading(false);
    }, 400);
  };

  useEffect(() => {
    console.log(organization);
  }, [organization]);

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <ScrollView className="px-4 mb-4" contentContainerStyle={{flexGrow: 1}}>
        <View className="items-center justify-center grow max-w-[320px] mx-auto w-full gap-4">
          <Image
            source={require('../assets/img/foodAppLogo.png')}
            style={{width: 100, height: 100}}
            resizeMode="contain"
          />

          <Text className="text-3xl font-bold text-neutral-50">
            Registruj se
          </Text>
          <Text className="font-medium text-neutral-50">
            Već imaš napravljen nalog...
          </Text>
          <Button
            text="Uloguj se"
            type="text"
            onPress={() => {
              navigation.navigate('Login');
            }}
          />

          <Input value={email} onChangeText={setEmail} placeholder="Email" />
          <Input
            value={password}
            onChangeText={setPassword}
            placeholder="Lozinka"
            secureTextEntry={isPasswordHidden}
            appendIcon={isPasswordHidden ? 'eye-off' : 'eye'}
            appendIconPress={() => setIsPasswordHidden(!isPasswordHidden)}
          />
          <Input
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Potvrdi lozinku"
            secureTextEntry={isConfirmPasswordHiddent}
            appendIcon={isConfirmPasswordHiddent ? 'eye-off' : 'eye'}
            appendIconPress={() =>
              setIsConfirmPasswordHidden(!isConfirmPasswordHiddent)
            }
          />
          <SelectComponent
            selectText="Izaberi organizaciju"
            onSelect={setOrganization}
            data={organizations}
            itemTextKey="name"
            marginTop={-52}
          />
          <Input
            value={registerNumber}
            onChangeText={setRegisterNumber}
            placeholder="Registarski broj"
          />
          <View className="w-full flex-row items-start gap-2">
            <Switch
              style={
                Platform.OS === 'ios'
                  ? {
                      transform: [{scaleX: 0.7}, {scaleY: 0.7}],
                    }
                  : {}
              }
              trackColor={{
                false: colors.neutral_300,
                true: colors.secondary_500,
              }}
              thumbColor={colors.secondary_500}
              value={readPrivacyPolicy}
              onValueChange={() => setReadPrivacyPolicy(!readPrivacyPolicy)}
            />
            <Text className="text-neutral-50 text-sm flex-1 font-medium">
              Pročitao sam politiku privatnosti i slažem se da se moji podaci o
              ličnosti obrađuju u skladu sa njom
            </Text>
          </View>
          <View className="w-full h-px bg-secondary-500" />
          <Text className="font-medium text-neutral-50">
            Ili pregledaj aplikaciju kao gost
          </Text>
          <Pressable
            className="flex items-center justify-center border border-secondary-500 h-12 w-12 bg-primary-800 rounded-full"
            onPress={() => navigation.navigate('Home')}>
            <Ionicon
              name="log-in-outline"
              size={24}
              color={colors.secondary_500}
            />
          </Pressable>
        </View>
      </ScrollView>
      <BottomFixedButton
        isLoading={loading}
        disabled={!readPrivacyPolicy}
        onPress={login}
        text="Registruj se"
      />
    </SafeAreaView>
  );
};

export default Login;
