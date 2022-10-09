import React from 'react';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { PhoneNumberUtil } from 'google-libphonenumber';

const libphonenumber = PhoneNumberUtil.getInstance();

import makeQuery from '@/helpers/makeQuery';
import SignIn from '@Screens/SignInScreen';
import { auth } from '@Server';

const SignInContainer = () => {
  const navigation = useNavigation();

  const handleGetCode = async (phoneNumber) => {
    const parsedPhoneNumber = libphonenumber.parseAndKeepRawInput(phoneNumber);
    const isValidNumber = libphonenumber.isValidNumber(parsedPhoneNumber);

    if (!isValidNumber) {
      return Toast.show({
        type: 'error',
        text1: 'Number is not valid',
      });
    }

    const { ok, data, message } = await makeQuery(auth.getCode(phoneNumber));

    console.log('DATA 123', ok, data, message);

    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });
      return;
    }

    navigation.navigate('SignInConfirm', { phoneNumber });
  };

  return <SignIn handleGetCode={handleGetCode} />;
};

export default SignInContainer;
