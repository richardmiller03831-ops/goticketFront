import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import { Wrapper } from '@Components/Wrapper';
import AppText from '@Components/AppText';
import {
  StatusColor,
  StatusName,
  TicketButton,
} from '@Screens/Tikets/TicketCard';
import share from '@Assets/svg/share.svg';
import reload from '@Assets/svg/reload.svg';
import QRCode from 'react-native-qrcode-svg';

export const DownloadChek = ({
  location = 'location',
  dateTime = 'dateTime',
  status = 'vip',
  price = '55',
  bonus = '12',
  ticket = '1/2',
  paymentStatus = StatusName.pending,
  phone = '1235345',
  nameCreator = 'Dima',
  nameEvent = 'Name',
}) => {
  const navigation = useNavigation();
  return (
    <Wrapper style={{ marginTop: 0, paddingTop: 40, paddingVertical: 28 }}>
      <HeaderNavigate
        style={{
          justifyContent: 'space-between',
          backgroundColor: 'inherit',
          height: 20,
        }}
        arrowBack
        onBack={() => navigation.navigate('Tickets')}
      >
        <AppText
          style={{
            color: '#000000',
            fontSize: 16,
            fontWeight: '700',
          }}
        >
          Tickets
        </AppText>
        <AppText
          style={{
            color: '#000000',
            fontSize: 14,
            fontWeight: '500',
          }}
        >
          {ticket}
        </AppText>
      </HeaderNavigate>
      <View style={styles.container}>
        <View style={[styles.spaceBetween, styles.ticketTextBottom]}>
          <AppText size={12}>{location}</AppText>
          <AppText
            size={15}
            weight={700}
            style={{
              textTransform: 'uppercase',
              color: StatusColor[paymentStatus],
            }}
          >
            {paymentStatus}
          </AppText>
        </View>
        <View style={styles.spaceBetween}>
          <AppText size={12} weight={600}>
            {dateTime}
          </AppText>
          <AppText size={12}>{status}</AppText>
        </View>
        <View
          style={[
            styles.spaceBetween,
            styles.ticketTextBottom,
            { marginBottom: 38, marginTop: 5 },
          ]}
        >
          <AppText size={14} weight={700}>
            {nameEvent}
          </AppText>
        </View>
        <View
          style={{
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <View>
            {StatusName.booked ? (
              <View>
                <AppText size={12} weight={500} style={{ marginBottom: 3 }}>
                  {nameCreator}
                </AppText>
                <AppText size={12} weight={500}>
                  {phone}
                </AppText>
              </View>
            ) : (
              <AppText weight={500}>{ticket}</AppText>
            )}
          </View>
          <View style={styles.flexEnd}>
            <View style={[styles.flexCenter, styles.alignCenter]}>
              <AppText weight={700}>$ {price}</AppText>
            </View>
            <View style={[styles.flexCenter, styles.alignCenter]}>
              <AppText weight={200}> + ${bonus} Free</AppText>
            </View>
          </View>
        </View>
      </View>

      <View style={{ alignItems: 'center', marginBottom: 37 }}>
        <QRCode
          value='https://www.youtube.com/watch?v=JbQ4aak43as&list=PLLIvH7waDctjK-8tj6Gvl426FrHBNACV-&index=6'
          size={230}
        />
      </View>

      <View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            marginBottom: 50,
          }}
        >
          <TicketButton title='Share' svg={share} style={{ marginRight: 20 }} />
          <TicketButton title='Reload' svg={reload} color='#DC0042' />
        </View>
      </View>

      <Pressable
        style={{ marginRight: 'auto', marginLeft: 'auto', marginBottom: 22 }}
      >
        <AppText size={14} weight={600} style={{ textTransform: 'uppercase' }}>
          Download the check
        </AppText>
      </Pressable>
      <AppText
        style={{ color: '#999999', marginRight: 'auto', marginLeft: 'auto' }}
      >
        After the event the tickets are kept for one more day
      </AppText>
    </Wrapper>
  );
};
const styles = StyleSheet.create({
  content: {
    marginTop: 3,
    height: '86%',
  },
  container: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 22,
    paddingVertical: 20,
    marginBottom: 10,
    borderRadius: 15,
  },
  spaceBetween: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexEnd: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  flexCenter: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  alignCenter: {
    alignItems: 'center',
  },
  ticketTextBottom: {
    marginBottom: 4,
  },
  ticketTextRight: {
    marginRight: 4,
  },
});
