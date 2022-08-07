import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import { Avatar } from '@Components/Profile/Avatar';
import userIMG from '../../assets/User.png';
import { ButtonFollowing } from '@Components/Profile/ButtonFollowing';
import { TabsCustom } from '@Components/Tabs';
import { useNavigation, useTheme } from '@react-navigation/native';
import { SceneMap } from 'react-native-tab-view';
import AppText from '@Components/AppText';
import CardItem from '@Components/Profile/CardItem';
import { HeaderBack } from '@Components/HeaderBack';
import arrowLeftWhite from '@Assets/svg/navigation/arrowLeftWhite.svg';
import sharingWhite from '@Assets/svg/sharingWhite.svg';
import crashIMG from '@Assets/crashIMG.png';

const EventsRoute = () => {
  const [cards, setCards] = useState([
    {
      id: 1,
      name: 'Rhythm Büro: Natura 2022',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      tickets: '1200/945',
      price: '$ 56',
    },
    {
      id: 2,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      tickets: '1200/945',
      price: '$ 56',
    },
    {
      id: 3,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      tickets: '1200/945',
      price: '$ 56',
    },
  ]);

  return (
    <View style={{ height: 400 }}>
      <FlatList
        data={cards}
        renderItem={({ item }) => (
          <CardItem
            key={item.id}
            name={item.name}
            date={item.date}
            location={item.location}
            // values={{ name: 'Tickets', value: item.tickets }}
            // price={item.price}
          />
        )}
      />
    </View>
  );
};

const AboutRoute = () => (
  <AppText
    style={{
      marginTop: 40,
      color: '#000000',
      fontWeight: '400',
      fontSize: 14,
      lineHeight: 19,
    }}
  >
    Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor
    condimentum laciniaquis vel eros donec tortor condimentum. Vestibulum lorem
    sed risus ultricies tristique nulla aliquet. Tortor condimentum laciniaquis
    vel eros donec tortor condimentum. Vestibulum lorem sed risus ultricies
    tristique nulla aliquet. Tortor condimentum lacinia quis vel eros donec
    tortor condimentum.
  </AppText>
);

const OrganizerProfile = (props) => {
  const navigation = useNavigation();
  const theme = useTheme();
  const [routes] = React.useState([
    { key: 'events', title: 'Events' },
    { key: 'about', title: 'About' },
  ]);

  const renderScene = SceneMap({
    events: EventsRoute,
    about: AboutRoute,
  });

  return (
    <View>
      <HeaderNavigate
        style={{
          backgroundColor: '#000000',
          paddingHorizontal: 25,
        }}
      >
        <HeaderBack
          arrowIconXml={arrowLeftWhite}
          onBack={() => navigation.navigate('Profile')}
        />
        <HeaderBack
          arrowIconXml={sharingWhite}
          onBack={() => navigation.navigate('Profile')}
        />
      </HeaderNavigate>

      <View style={styles(theme).containerHeading}>
        <View style={styles(theme).container}>
          <Avatar name='Emillia Clarke' img={userIMG} />
          <View style={styles(theme).infoContent}>
            <Text style={styles(theme).infoCount}>12 444 followers </Text>
            <ButtonFollowing onPress={() => alert('Following')} />
          </View>
        </View>
      </View>

      <SafeAreaView>
        <View style={{ marginTop: 20, paddingHorizontal: '5%' }}>
          <TabsCustom
            renderScene={renderScene}
            routes={routes}
            defaultIndex={props.route.params.defaultIndex || 0}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = (theme) =>
  StyleSheet.create({
    container: {
      marginTop: -40,
    },
    item: {
      backgroundColor: '#f9c2ff',
      padding: 20,
      marginVertical: 8,
      marginHorizontal: 16,
    },
    title: {
      fontSize: 32,
    },

    containerHeading: {
      display: 'flex',
      marginTop: -40,

      borderTopLeftRadius: 40,
      borderTopRightRadius: 40,
      paddingLeft: 25,
      paddingRight: 25,
      backgroundColor: theme.background,
    },

    infoContent: {
      marginTop: 5,
      alignItems: 'center',
      width: '100%',
    },

    infoCount: {
      fontWeight: '400',
      textAlign: 'center',
      fontSize: 12,
      lineHeight: 18,
      color: '#000000',
    },
  });

export default OrganizerProfile;
