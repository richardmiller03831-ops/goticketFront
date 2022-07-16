import React, { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { NextButton } from '@Components/NextButton';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import closeICO from '@Assets/close.png';
import AppText from '@Components/AppText';
import { Wrapper } from '@/components/Wrapper';
import CheckBox from 'react-native-check-box';
import { useNavigation, useRoute } from '@react-navigation/native';
import AppInput from '../AppInput';
import bottomArrowIcon from '@Assets/bottomArrowIcon.svg';
import { SvgXml } from 'react-native-svg';
import { event } from '@/server';
import GlobalLoader from '../GlobalLoader';
import Toast from 'react-native-toast-message';
import dayjs from 'dayjs';

export const SuccessBook = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView>
      <HeaderNavigate style={styles.headerNavigate}>
        <Pressable
          style={{ height: 14 }}
          onPress={() => navigation.navigate('Home')}
        >
          <Image style={{ height: '100%' }} source={closeICO} />
        </Pressable>
        <AppText
          style={{
            color: '#000000',
            fontWeight: '800',
            fontSize: 14,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Buy Tickets
        </AppText>
      </HeaderNavigate>
      <Wrapper style={styles.wrapper}>
        <View
          style={{ display: 'flex', alignContent: 'center', marginTop: 40 }}
        >
          <View
            style={{
              height: 160,
              width: 160,
              marginLeft: 'auto',
              marginRight: 'auto',
              backgroundColor: '#C4C4C4',
              marginBottom: 32,
            }}
          />
          <AppText
            style={{
              textAlign: 'center',
              color: '#4F4F4F',
              fontWeight: 'bold',
              fontSize: 18,
            }}
          >
            Your request is accepted
          </AppText>
          <AppText style={{ textAlign: 'center', color: '#4F4F4F' }}>
            When the author of the event confirms your request, tickets will
            appear in the Tickets section, and the money will be debited
          </AppText>
        </View>
      </Wrapper>
      <NextButton
        style={styles.button}
        onPress={() => navigation.navigate('Tickets')}
      >
        Go to tickets
      </NextButton>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerNavigate: {
    width: '100%',
    height: 100,
    alignItems: 'flex-end',
    paddingHorizontal: 25,
    paddingBottom: 25,
    position: 'absolute',
    zIndex: 2,
    backgroundColor: 'white',
  },
  wrapper: {
    marginTop: 200,
    marginBottom: 190,
    margin: 10,
  },
  button: {
    margin: 25,
  },
});
