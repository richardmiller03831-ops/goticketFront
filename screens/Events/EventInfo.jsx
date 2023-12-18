import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
import AppText from '@Components/AppText';
import { Wrapper } from '@Components/Wrapper';
import Person from '@Components/Person';
import ManageEvent from '@Components/Event/ManageEvent';
import { SvgXml } from 'react-native-svg';
import locationIcon from '@Assets/locationIcon.svg';
import timeIcon from '@Assets/time.svg';
import dayjs from 'dayjs';
import { event, staticFile } from '@/server';
import BuyTicket from '@Components/Event/BuyTicket';
import GlobalLoader from '@Components/GlobalLoader';
import useUser from '@Hooks/useUser';
import { Like } from '@Components/Like';
import makeQuery from '@/helpers/makeQuery';
import useFavorites from '@Hooks/useFavorites';
import { imagesToSliderData } from '@Components/UI/Card/CardMedia';
import { ContentSlider } from '@Components/Home/ContentSlider';

const reviewsMocks = [
  {
    name: 'Petro Ivanov',
    date: '11/11/2022 11:00',
    text: 'Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum laciniaquis vel eros donec tortor condimentum. Vestibulum lorem sed',
  },
  {
    name: 'Petro Ivanov',
    date: '11/11/2022 11:00',
    text: 'Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum laciniaquis vel eros donec tortor condimentum. Vestibulum lorem sed',
  },
  {
    name: 'Petro Ivanov',
    date: '11/11/2022 11:00',
    text: 'Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum laciniaquis vel eros donec tortor condimentum. Vestibulum lorem sed',
  },
];

const EventInfo = ({ route, ...props }) => {
  const { eventId } = route.params;
  const [eventInfo, setEventInfo] = useState(null);
  const { isMe } = useUser();

  const fetchData = async () => {
    const { data, ok, message } = await makeQuery(
      event.getList(`?id=${eventId}`)
    );
    console.log({ data, ok, message });

    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });

      return;
    }

    setEventInfo({
      ...data,
<<<<<<< HEAD
      demoLinks: data.demoLinks.map((element, index) => ({
        id: index,
        img: staticFile.getStatic(element),
      })),
=======
      demoLinks: imagesToSliderData(data.demoLinks),
>>>>>>> final
      addressShort: data.address.split(',').slice(0, 2).join(' - '),
      timeStart: dayjs(data.startDate).format('MMM DD - H:mm'),
      organizer: `${data.creator.name} ${data.creator.surname}`,
      organizerAvatar: staticFile.getStatic(data.creator.avatar),
      finished: dayjs().isAfter(data.endDate),
      guestsCount: data.guests.length || 0,
      reviewsCount: 0,
      role: isMe(data.creator.id) ? 'owner' : '',
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const myEvent = eventInfo?.role !== '';
  const { getLike, toggleLike } = useFavorites(eventId);

  if (!eventInfo) {
    return <GlobalLoader />;
  }

  return (
    <ScrollView>
      <View style={styles.imageContainer}>
        <Like
          isActive={getLike()}
          onPress={toggleLike}
          style={{ marginTop: 20 }}
        />
<<<<<<< HEAD
        <ContentSlider images={eventInfo.demoLinks || []} />
=======
        <ContentSlider images={eventInfo.demoLinks || []} size={'large'} />
>>>>>>> final
      </View>
      <SafeAreaView>
        <Wrapper style={styles.eventInfo}>
          <TouchableOpacity onPress={() => navigation.navigate('OrganizerProfile', { eventId: eventId })}>
            <Person
              status={'Organizer'}
              name={eventInfo.organizer}
              avatar={eventInfo.organizerAvatar}
            />
          </TouchableOpacity>
          <View style={styles.infoContainer}>
            <AppText
              style={[styles.boldText, { marginBottom: 10 }]}
              weight={700}
            >
              {eventInfo.name}
            </AppText>
            <View style={styles.infoItem}>
              <View style={styles.infoItemIcon}>
                <SvgXml xml={locationIcon} />
              </View>
              <AppText weight={500} size={12}>
                {eventInfo.addressShort}
              </AppText>
            </View>
            <View style={styles.infoItem}>
              <View style={styles.infoItemIcon}>
                <SvgXml xml={timeIcon} />
              </View>
              <AppText weight={500} size={12}>
                {eventInfo.timeStart}
              </AppText>
            </View>
            <View>
              <AppText
                style={[styles.textInfo, { fontSize: 14, marginTop: 15 }]}
              >
                {eventInfo.fullDescription}
              </AppText>
            </View>
          </View>
          <View>
          {myEvent ? (
              <ManageEvent {...eventInfo} />
            ) : eventInfo.finished ? (
              <></>
            ) : (
              <BuyTicket {...eventInfo} />
            )}
          </View>
        </Wrapper>
      </SafeAreaView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  eventInfo: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    height: '100%',
    marginTop: -60,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    backgroundColor: '#fff',
    paddingVertical: 20,
  },
  imageContainer: {
    backgroundColor: '#ddd',
    width: '100%',
    height: 300,
  },
  infoContainer: {
    marginVertical: 20,
  },
  infoItem: {
    flexDirection: 'row',
    marginTop: 5,
  },
  infoItemIcon: {
    width: 25,
    alignItems: 'center',
    marginLeft: -5,
    marginRight: 5,
  },
  boldText: {
    color: '#4F4F4F',
    fontWeight: '500',
    fontSize: 20,
    lineHeight: 19,
  },

  textInfo: {
    marginTop: 3,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 17,
  },
});

export default EventInfo;
