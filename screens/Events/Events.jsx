import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { TabsCustom } from '@Components/Tabs';
import { useNavigation } from '@react-navigation/native';
import CardItem from '@Components/Profile/CardItem';
import AppText from '@Components/AppText';
import { Wrapper } from '@Components/Wrapper';
import { Like } from '@Components/Like';
import useQuery from '@Hooks/useQuery';
import Toast from 'react-native-toast-message';
import { NextButton } from '@Components/NextButton';
import { SearchBackdrop } from '@Components/Home/SearchBackdrop';

const EnumEvents = {
  DiscoverEvents: 'discoverEvents',
  CreateEvents: 'createEvents',
};

const AllEventsTab = () => {
  const navigation = useNavigation();

  const [cards, setCards] = useState([
    {
      id: 1,
      name: 'Rhythm Büro: Natura 2022',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
      demoLinks: [
        'https://cdn.dribbble.com/users/5016432/screenshots/15113262/media/c4e586e02690d5b882506793481eb347.png',
      ],
    },
    {
      id: 2,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
      demoLinks: [
        'https://cdn.dribbble.com/users/5016432/screenshots/15113262/media/c4e586e02690d5b882506793481eb347.png',
      ],
    },
    {
      id: 3,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
      demoLinks: [
        'https://cdn.dribbble.com/users/5016432/screenshots/15113262/media/c4e586e02690d5b882506793481eb347.png',
      ],
    },
    {
      id: 4,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
      demoLinks: [
        'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/minecraft-creeper-face.jpg',
        'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/minecraft-creeper-face.jpg',
        'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/minecraft-creeper-face.jpg',
      ],
    },
    {
      id: 5,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
      demoLinks: [
        'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/minecraft-creeper-face.jpg',
      ],
    },
    {
      id: 6,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
      demoLinks: [
        'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/minecraft-creeper-face.jpg',
      ],
    },
    {
      id: 7,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
      demoLinks: [
        'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/img/minecraft-creeper-face.jpg',
      ],
    },
  ]);

  return (
    <FlatList
      data={cards}
      renderItem={({ item }) => (
        <Pressable
          key={item.id}
          onPress={() => navigation.navigate('EventInfo', { eventId: 1 })}
        >
          <CardItem
            key={item.id}
            name={item.name}
            date={item.date}
            location={item.location}
            demoLinks={item?.demoLinks}
          >
            <View style={{ marginTop: 5 }}>
              <Pressable onPress={() => alert('view reviews')}>
                <AppText style={styles.viewReviews}>view reviews</AppText>
              </Pressable>
              <Like
                style={{ paddingTop: 0, marginTop: -5, right: 0 }}
                onPress={() => alert('like')}
              />
            </View>
          </CardItem>
        </Pressable>
      )}
    />
  );
};

const MyEventsTab = () => {
  const [cards, setCards] = useState([
    {
      id: 1,
      name: 'Rhythm Büro: Natura 2022',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 2,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 3,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 4,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 5,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 6,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 7,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 8,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 9,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
  ]);

  return (
    <View>
      <FlatList
        data={cards}
        renderItem={({ item }) => (
          <CardItem
            key={item.id}
            name={item.name}
            date={item.date}
            location={item.location}
            values={{ name: 'Reviews', value: item.reviews }}
            deleteButton
            onDelete={() => alert('red')}
          />
        )}
      />
    </View>
  );
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'row-reverse',
  justifyContent: 'space-between',
  width: '100%',
  marginBottom: '7%',
};

const Events = () => {
  const navigation = useNavigation();
  const [showBackdrop, setShowBackdrop] = useState(false);
  const [selectedSort, setSelectedSort] = useState({
    label: 'All',
    value: 'all',
  });

  const [radioButtons] = useState([
    {
      id: '1',
      label: 'All',
      value: 'all',
      containerStyle,
      selected: true,
    },
    {
      id: '2',
      label: 'Favourites',
      value: 'favourites',
      containerStyle,
    },
    {
      id: '3',
      label: 'Past',
      value: 'past',
      containerStyle,
    },
    {
      id: '4',
      label: 'Future',
      value: 'future',
      containerStyle,
    },
  ]);

  const [activeTab, setActiveTab] = useState({
    key: EnumEvents.DiscoverEvents,
    value: 'Go discover events',
  });
  const [routes] = React.useState([
    { key: 'allEvents', title: 'All events' },
    { key: 'myEvents', title: 'My events' },
  ]);

  const renderScene = ({ route }) => {
    switch (route.key) {
      case 'allEvents':
        return <AllEventsTab />;
      case 'myEvents':
        return <MyEventsTab />;
      default:
        return null;
    }
  };

  const onClick = (key) => {
    switch (key) {
      case EnumEvents.DiscoverEvents: {
        return;
      }
      case EnumEvents.CreateEvents: {
        return;
      }
      default:
        return;
    }
  };

  try {
    return (
      <Wrapper style={{ height: '90%' }}>
        <View
          style={{
            marginBottom: 20,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <AppText
            style={{
              color: '#000000',
              fontSize: 24,
              lineHeight: 28,
              fontWeight: '700',
            }}
          >
            Events
          </AppText>

          {activeTab.key === EnumEvents.DiscoverEvents && (
            <Pressable onPress={() => setShowBackdrop(true)}>
              <AppText
                style={{
                  fontWeight: '600',
                  textTransform: 'uppercase',
                }}
              >
                Sort by: {selectedSort.label}
              </AppText>
            </Pressable>
          )}
        </View>

        <View style={{ marginBottom: 'auto', paddingBottom: 110 }}>
          <TabsCustom
            renderScene={renderScene}
            routes={routes}
            onSelect={(index) =>
              setActiveTab((prev) =>
                index === 0
                  ? {
                      key: EnumEvents.DiscoverEvents,
                      value: 'Go discover events',
                    }
                  : {
                      key: EnumEvents.CreateEvents,
                      value: 'Create event',
                    }
              )
            }
          />
        </View>
        <NextButton onPress={() => onClick(activeTab.key)}>
          {activeTab.value}
        </NextButton>
        <SearchBackdrop
          setShowBackdrop={setShowBackdrop}
          showBackdrop={showBackdrop}
          setSelectedSort={setSelectedSort}
          values={radioButtons}
        />
      </Wrapper>
    );
  } catch (error) {
    console.log('ERROR', error);
    return null;
  }
};

const styles = StyleSheet.create({
  viewReviews: {
    fontWeight: '600',
    fontSize: 12.843,
    lineHeight: 17,
    letterSpacing: 0.183471,
    textTransform: 'uppercase',
    color: '#4F4F4F',
  },
});

export default Events;
