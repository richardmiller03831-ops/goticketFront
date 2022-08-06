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
import bottomArrowIcon from '@Assets/bottomArrowIcon.svg';
import { SvgXml } from 'react-native-svg';
import { event } from '@/server';
import GlobalLoader from '../GlobalLoader';
import Toast from 'react-native-toast-message';
import dayjs from 'dayjs';

export const BuyTickets = () => {
  const [tickets, setTickets] = useState([]);
  const navigation = useNavigation();
  const { params } = useRoute();

  useEffect(() => {
    (async () => {
      const { data, message } = await event.getTickets(params.event.id);

      if (!data) {
        Toast.show({
          type: 'error',
          text1: message,
        });
        return;
      }

      setTickets(data);
    })();
  }, [params.event]);

  console.log(params.event)

  if (!tickets.length) {
    return <GlobalLoader />;
  }

  return (
    <SafeAreaView>
      <View style={styles.container}>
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
          <View style={styles.textContainer}>
            <View style={styles.inlineText}>
              <AppText style={{ ...styles.textInfo, ...styles.right20 }}>
                {dayjs(event.startDate).format('MMM Do YYYY, HH:mm')}
              </AppText>
              <AppText style={styles.textInfo}>{event.address}</AppText>
            </View>
            <AppText style={styles.textInfo}>
              Tickets:{' '}
              {`${tickets.reduce(
                (calc, { totalCount }) => calc + totalCount,
                0
              )}/${tickets.reduce(
                (calc, { currentCount }) => calc + currentCount,
                0
              )}`}
            </AppText>
            <AppText style={styles.textInfo}>
              Sales end on{' '}
              {dayjs(event.endDate).format('MMM Do, YYYY at HH:mm')}
            </AppText>
          </View>
          <View>
            {tickets.map((ticket) => (
              <View style={styles.ticket}>
                <View>
                  <AppText style={styles.bold}>{ticket.name}</AppText>
                  <View style={styles.inlineText}>
                    <AppText style={styles.bold}>$ {ticket.price}</AppText>
                    <AppText style={styles.default}>
                      {' '}
                      + ${ticket.serviceCharge} Fee
                    </AppText>
                  </View>
                </View>
                <View style={styles.input}>
                  <TextInput
                    keyboardType='numeric'
                    defaultValue='1'
                    onChangeText={(text) => (ticket.count = Number(text))}
                  />
                  <SvgXml xml={bottomArrowIcon} />
                </View>
              </View>
            ))}
          </View>
        </Wrapper>
        <NextButton
          style={styles.button}
          onPress={() =>
            navigation.navigate(Object.keys(params.event?.requiredAdditionalInfo || {}).some(key => Boolean(params.event.requiredAdditionalInfo[key])) ? 'BuyTickets2' : 'BuyTickets3', { event: params.event, tickets })
          }
        >
          Next
        </NextButton>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    justifyContent: 'space-between',
  },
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
    marginTop: 100,
    margin: 10,
  },
  textContainer: {
    paddingBottom: 15,
    borderBottomColor: '#E0E0E0',
    borderBottomWidth: 1,
  },
  inlineText: {
    flexDirection: 'row',
  },
  right20: {
    marginRight: 20,
  },
  textInfo: {
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 25,
    color: '#5B5B5B',
  },
  ticket: {
    paddingVertical: 15,
    borderBottomColor: '#E0E0E0',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bold: {
    lineHeight: 22,
    fontWeight: 'bold',
    color: '#5B5B5B',
  },
  default: {
    lineHeight: 22,
    color: '#5B5B5B',
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    borderWidth: 1,
  },
  button: {
    margin: 25,
  },
});
