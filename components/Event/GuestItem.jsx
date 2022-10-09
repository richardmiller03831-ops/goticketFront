import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import AppText from '@Components/AppText';
import userIMG from '@Assets/User.png';
import { Avatar } from '@Components/Profile/Avatar';
import makeQuery from '@/helpers/makeQuery';
import { guest } from '@/server';
import Toast from 'react-native-toast-message';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Button } from '@Components/UI';

const statusColor = {
  accepted: '#27AE60',
  denied: '#DC0042',
};

const GuestItem = (props) => {
  const {
    id = null,
    name = '',
    ticketsNum = 0,
    status = null,
    userAvatar,
    onSelectGuest,
    onChangeGuest,
  } = props;

  const isRequestStatus = status === 'request';
  const isDenied = status === 'denied';

  dayjs.extend(relativeTime);
  const handleOnAccept = async () => {
    const { data, message, ok } = await makeQuery(
      guest.setStatus({ id, status: 'accepted' })
    );

    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });
      return;
    }

    onChangeGuest();
  };

  const handleOnDeny = async () => {
    const { data, message, ok } = await makeQuery(
      guest.setStatus({ id, status: 'denied' })
    );

    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });
      return;
    }

    onChangeGuest();
  };

  return (
    <View style={[style.guest, isDenied && style.guestDisable]}>
      <View style={style.avatarContainer}>
        <Pressable onPress={() => onSelectGuest(id)}>
          <Avatar
            img={userAvatar || userIMG}
            styleImageWrap={style.avatar}
            styleWrap={style.avatar}
          />
        </Pressable>
      </View>
      <View style={style.container}>
        <Pressable onPress={() => onSelectGuest(id)}>
          <View style={style.info}>
            <AppText style={style.textCommon} weight={700}>
              {name}
            </AppText>
            <AppText style={style.textCommon}>{ticketsNum} tickets</AppText>
          </View>
        </Pressable>
        <View>
          {!isRequestStatus ? (
            <AppText
              weight={700}
              style={[
                style.textCommon,
                { textTransform: 'uppercase', color: statusColor[status] },
              ]}
            >
              {status}
            </AppText>
          ) : (
            <View style={style.buttons}>
              <Button
                size={'small'}
                onPress={handleOnAccept}
                styleContainer={{
                  paddingHorizontal: 10,
                  borderRadius: 10,
                  marginRight: 5,
                }}
              >
                Accept
              </Button>
              <Button
                color={'white'}
                size={'small'}
                onPress={handleOnDeny}
                styleContainer={{ paddingHorizontal: 10, borderRadius: 10 }}
              >
                Deny
              </Button>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  guest: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: 8,
    width: '100%',
  },
  guestDisable: {
    opacity: 0.5,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '83%',
  },
  info: {
    flexDirection: 'column',
  },
  buttons: {
    flexDirection: 'row',
  },
  textCommon: {
    color: '#5B5B5B',
  },
  avatar: {
    width: 50,
    height: 50,
  },
  avatarContainer: {
    width: '17%',
  },
});

export default GuestItem;
