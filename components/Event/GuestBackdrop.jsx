import React, { useEffect, useState } from 'react';
import { Backdrop } from 'react-native-backdrop';
import { StyleSheet, View } from 'react-native';
import { Avatar } from '@Components/Profile/Avatar';
import userIMG from '@Assets/User.png';
import AppText from '@Components/AppText';
import makeQuery from '@/helpers/makeQuery';
import { guest, staticFile } from '@/server';
import Toast from 'react-native-toast-message';
import dayjs from 'dayjs';
import GlobalLoader from '@Components/GlobalLoader';
import { Button } from '@Components/UI';

const GuestBackdrop = (props) => {
  const { isOpen = false, setIsOpen, guestId } = props;

  const [guestInfo, setGuestInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleOnAccept = async () => {
    const { data, message, ok } = await makeQuery(
      guest.setStatus({ id: guestInfo.id, status: 'accepted' })
    );

    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });
    }
  };

  const handleOnDeny = async () => {
    const { data, message, ok } = await makeQuery(
      guest.setStatus({ id: guestInfo.id, status: 'denied' })
    );

    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });
    }
  };

  useEffect(() => {
    setLoading(true);
    (async () => {
      if (!guestId) {
        return;
      }
      const { data, message, ok } = await makeQuery(guest.getById(guestId));

      if (!ok) {
        Toast.show({
          type: 'error',
          text1: message,
        });
      }

      const item = data[0];

      console.log(item);

      setGuestInfo({
        id: item.id,
        status: item.status,
        avatar: item.user.avatar,
        name: item.user.name,
        surname: item.user.surname,
        age: dayjs(Date.now()).diff(item.user.birthdate, 'years'),
        eventsNum: item.user.events?.length || 0,
        ticketType: item.ticket.type,
        followingNum: 0,
        user: item.user,
        ticketsNum: item.ticket.totalCount,
        userAvatar: staticFile.getStatic(item.user.avatar),
      });
      setLoading(false);
    })();
  }, [guestId]);

  const isRequestStatus = guestInfo?.status === 'request';

  return (
    <Backdrop
      visible={isOpen}
      handleClose={() => setIsOpen(false)}
      swipeConfig={{
        velocityThreshold: 0.3,
        directionalOffsetThreshold: 80,
      }}
      animationConfig={{
        speed: 14,
        bounciness: 4,
      }}
      overlayColor='rgba(0,0,0,0.32)'
      containerStyle={{
        borderColor: '#fff',
        backgroundColor: '#fff',
        borderTopStartRadius: 24,
        borderTopEndRadius: 24,
      }}
    >
      {loading || !guestInfo ? (
        <GlobalLoader style={{ paddingVertical: 100, width: '100%' }} />
      ) : (
        <View style={style.guest}>
          <View style={style.guestInfo}>
            <View style={style.avatarContainer}>
              <Avatar
                img={guestInfo.userAvatar || userIMG}
                styleWrap={style.avatarWrapper}
              />
            </View>
            <View style={style.container}>
              <View
                style={{
                  paddingHorizontal: 8,
                  paddingVertical: 5,
                }}
              >
                <AppText style={style.textCommon} size={18} weight={700}>
                  {guestInfo?.name} {guestInfo?.surname}
                </AppText>
              </View>
              <View style={style.info}>
                <View style={style.infoItem}>
                  <AppText
                    style={[style.textCommon, { marginRight: 5 }]}
                    weight={700}
                  >
                    {guestInfo?.eventsNum}
                  </AppText>
                  <AppText style={style.textCommon} size={12}>
                    Events
                  </AppText>
                </View>
                <View
                  style={[
                    style.infoItem,
                    {
                      borderLeftWidth: 1,
                      borderColor: '#C4C4C4',
                    },
                  ]}
                >
                  <AppText
                    style={[style.textCommon, { marginRight: 5 }]}
                    weight={700}
                  >
                    {guestInfo?.followingNum}
                  </AppText>
                  <AppText style={style.textCommon} size={12}>
                    Following
                  </AppText>
                </View>
              </View>
            </View>
          </View>
          <View>
            <AppText style={{ color: '#999999', marginVertical: 5 }}>
              {guestInfo.user.aboutMe}
            </AppText>
            <AppText style={style.textInfo}>
              Instagram:{' '}
              <AppText weight={700}>{guestInfo.user.instagram}</AppText>
            </AppText>
            <AppText style={style.textInfo}>
              Age: <AppText weight={700}>{guestInfo.age}</AppText>
            </AppText>
            <AppText style={style.textInfo}>
              Ticket type:{' '}
              <AppText weight={700}>{guestInfo.ticketType}</AppText>
            </AppText>
          </View>
          {!isRequestStatus ? (
            <></>
          ) : (
            <View style={style.bottomContainer}>
              <AppText style={{ textAlign: 'center', marginVertical: 16 }}>
                {guestInfo.ticketsNum} ticket
              </AppText>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <Button
                  styleContainer={{ width: '48%' }}
                  size={'small'}
                  onPress={handleOnAccept}
                >
                  ACCEPT
                </Button>
                <Button
                  styleContainer={{ width: '48%' }}
                  size={'small'}
                  onPress={handleOnDeny}
                  color={'white'}
                >
                  Deny
                </Button>
              </View>
            </View>
          )}
        </View>
      )}
    </Backdrop>
  );
};

const style = StyleSheet.create({
  guest: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  guestInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {},
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
  },
  textCommon: {
    color: '#5B5B5B',
  },
  avatarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: '30%',
    alignItems: 'center',
  },
  textInfo: {
    marginVertical: 2,
  },
  bottomContainer: {
    borderTopWidth: 1,
    borderColor: '#ddcbff',
    marginTop: 24,
  },
});

export default GuestBackdrop;
