import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '@Components/AppText';
import crash from '@Assets/crash.svg';
import { Wrapper } from '@Components/Wrapper';
import { Like } from '@Components/Like';
import { ContentSlider } from '@Components/Home/ContentSlider';
import Person from '@Components/Person';
import { NextButton } from '@Components/NextButton';
import ManageEvent from '@Components/Event/ManageEvent';
import Reviews from '@Components/Reviews/Reviews';
import { SvgXml } from 'react-native-svg';
import locationIcon from '@Assets/locationIcon.svg';
import timeIcon from '@Assets/time.svg';
import dayjs from 'dayjs';
import { staticFile } from '@/server';

const reviewsMocks = [
  {
    name: 'Petro Ivanov',
    date: '11/11/2022 11:00',
    text: 'Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum laciniaquis vel eros donec tortor condimentum. Vestibulum lorem sed'
  },
  {
    name: 'Petro Ivanov',
    date: '11/11/2022 11:00',
    text: 'Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum laciniaquis vel eros donec tortor condimentum. Vestibulum lorem sed'
  },
  {
    name: 'Petro Ivanov',
    date: '11/11/2022 11:00',
    text: 'Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum laciniaquis vel eros donec tortor condimentum. Vestibulum lorem sed'
  }
];

const EventInfo = ({ route, ...props }) => {
  const { eventId } = route.params;
  const [eventInfo, setEventInfo] = useState(null);

  const fetchData = async () => {
    // const { data, ok, message } = await useQuery(
    //   event.getList(`?id=${eventId}`)
    // );
    // console.log({ data, ok, message });
    //
    // if (!ok) {
    //   Toast.show({
    //     type: 'error',
    //     text1: message,
    //   });
    //
    //   return;
    // }

    const data = {
      'id': 2,
      'name': 'Minecon: Nether Update 2023',
      'startDate': '2022-02-24T02:00:00.777Z',
      'endDate': '2022-02-27T02:00:00.777Z',
      'createDate': '2022-08-23T11:34:00.336Z',
      'shortDescription': 'As you might have heard, we\'re changing things up with MINECON',
      'fullDescription': 'As you might have heard, we\'re changing things up with MINECON this year to make sure it\'s the most inclusive event yet. You can read all about it here, on our special MINECON page, but the short version is that we\'re creating an amazing 90 minute show, livestreamed to every corner of the globe. Do globes have corners? They do in Minecraft!',
      'demoLinks': [],
      'type': [
        'Festival'
      ],
      'location': {
        'lat': 48.187019,
        'lon': 23.88558
      },
      'address': 'Dubove, Dubove Settlement Hromada, Tiachiv Raion, Zakarpattia Oblast, 90531, Ukraine',
      'bank': [
        '111'
      ],
      'isPrivate': false,
      'isHidden': false,
      'requiredAdditionalInfo': {
        'isAgeRequired': true,
        'minRequiredAge': 18,
        'isSexRequired': false,
        'isIDCodeRequired': false,
        'isInstagramRequired': false
      },
      'tickets': [
        {
          'id': 2,
          'name': 'Natura 2021 VIP',
          'price': 3500,
          'preOrderPrice': 250,
          'lastChancePrice': 5000,
          'serviceCharge': 12,
          'totalCount': 500,
          'currentCount': 500,
          'type': 'VIP',
          'canBeBooked': true
        }
      ],
      'coupons': [
        'MINE'
      ],
      'creator': {
        'id': 1,
        'name': 'Kaneki',
        'surname': 'Ken',
        'phone': '+380680243127',
        'email': 'example@gmail.com',
        'birthdate': '2022-02-24T02:00:00.777Z',
        'IDcode': null,
        'address': null,
        'location': null,
        'instagram': '@all_die',
        'aboutMe': null,
        'sex': 'men',
        'avatar': "static/user/1/avatar.jpg",
        'pushNotificationToken': null,
        'payments': [],
        'events': [
          {
            'id': 1,
            'name': 'Minecon: Snow Update 2022',
            'startDate': '2022-02-24T02:00:00.777Z',
            'endDate': '2022-02-27T02:00:00.777Z',
            'createDate': '2022-08-23T11:33:29.706Z',
            'shortDescription': 'Do globes have corners? They do in Minecraft!',
            'fullDescription': 'As you might have heard, we\'re changing things up with MINECON this year to make sure it\'s the most inclusive event yet. You can read all about it here, on our special MINECON page, but the short version is that we\'re creating an amazing 90 minute show, livestreamed to every corner of the globe. Do globes have corners? They do in Minecraft!',
            'demoLinks': [],
            'type': [
              'Festival'
            ],
            'location': {
              'lat': 48.187019,
              'lon': 23.88558
            },
            'address': 'Dubove, Dubove Settlement Hromada, Tiachiv Raion, Zakarpattia Oblast, 90531, Ukraine',
            'bank': [
              '111'
            ],
            'isPrivate': false,
            'isHidden': false,
            'requiredAdditionalInfo': {
              'isAgeRequired': true,
              'minRequiredAge': 18,
              'isSexRequired': false,
              'isIDCodeRequired': false,
              'isInstagramRequired': false
            },
            'coupons': [
              'MINE'
            ]
          }
        ],
        'guests': []
      },
      'guests': []
    };

    setEventInfo({
      ...data,
      addressShort: data.address.split(',').slice(0, 2).join(' - '),
      timeStart: dayjs(data.startDate).format('MMM DD - H:mm'),
      organizer: `${data.creator.name} ${data.creator.surname}`,
      organizerAvatar: staticFile.getStatic(data.creator.avatar),
      // finished: Date.now() - new Date(data.endDate) > 0,
      finished: false,
      guestsCount: data.guests.length || 0,
      reviewsCount: 0,
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const myEvent = true;
  const img =
    'https://images6.alphacoders.com/108/thumb-1920-1082090.jpg';

  if (!eventInfo) {
    return (
      <View>
        <AppText>Loading....</AppText>
      </View>
    );
  }

  return (
    <ScrollView>
      <View style={styles.imageContainer}>
        {/*<Like />*/}
        <ContentSlider
          images={[
            { id: 1, img },
            { id: 2, img },
            { id: 3, img }
          ]}
        />
      </View>
      <SafeAreaView>
        <Wrapper style={styles.eventInfo}>
          <Person
            status={'Organizer'}
            name={eventInfo.organizer}
            avatar={eventInfo.organizerAvatar}
          />
          <View style={styles.infoContainer}>
            <AppText style={[styles.boldText, { marginBottom: 10 }]} weight={700}>{eventInfo.name}</AppText>
            <View style={styles.infoItem}>
              <View style={styles.infoItemIcon}>
                <SvgXml xml={locationIcon} />
              </View>
              <AppText weight={500} size={12}>{eventInfo.addressShort}</AppText>
            </View>
            <View style={styles.infoItem}>
              <View style={styles.infoItemIcon}>
                <SvgXml xml={timeIcon} />
              </View>
              <AppText weight={500} size={12}>{eventInfo.timeStart}</AppText>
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
            ) : (
              <Reviews reviews={reviewsMocks} />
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
    paddingVertical: 20
  },
  imageContainer: {
    backgroundColor: '#ddd',
    width: '100%',
    height: 300,
  },
  infoContainer: {
    marginVertical: 20
  },
  infoItem: {
    flexDirection: 'row',
    marginTop: 5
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
    lineHeight: 19
  },

  textInfo: {
    marginTop: 3,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 17,
  },
});

export default EventInfo;
