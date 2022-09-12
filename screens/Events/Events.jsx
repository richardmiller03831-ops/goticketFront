import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { TabsCustom } from '@Components/Tabs';
import { useNavigation } from '@react-navigation/native';
import CardItem from '@Components/Profile/CardItem';
import AppText from '@Components/AppText';
import { Wrapper } from '@Components/Wrapper';
import useQuery from '@Hooks/useQuery';
import Toast from 'react-native-toast-message';
import { NextButton } from '@Components/NextButton';
import { SearchBackdrop } from '@Components/Home/SearchBackdrop';
import { event, ticket } from '@/server';
import dayjs from 'dayjs';
import useUser from '@Hooks/useUser';
import { useSnapshot } from 'valtio';
import { store } from '@/globalState';

const EnumEvents = {
  DiscoverEvents: 'discoverEvents',
  CreateEvents: 'createEvents'
};

const AllEventsTab = () => {
  const navigation = useNavigation();
  const { authorized } = useSnapshot(store);
  const [loading, setLoading] = useState(false);
  const [cards, setCards] = useState([]);
  const { isMe } = useUser();

  const fetchData = async () => {
    setLoading(true);
    // const { data, ok, message } = await useQuery(event.geEvents());
    const { data, ok, message } = await useQuery(ticket.getMyTickets());

    console.log('this data', data);

    if (ok) {
      const newData = data.map(({ event: item, ...ticket }) => ({
        id: item.id,
        event: item,
        name: item.name,
        date: dayjs(item.createDate).format('MMM D, HH:mm'),
        location: item.address.split(', ')[0],
        role: isMe(item.creator?.id) ? 'owner' : '',
        finished: dayjs().isAfter(item.endDate),
        ticket: ticket,
        requests: item.guests?.reduce((acc, next) => next.status = 'request' ? acc + 1 : acc, 0)
      }));
      setCards(newData);
      setLoading(false);
    } else {
      Toast.show({
        type: 'error',
        text1: message
      });
      setLoading(false);
      navigation.navigate('TabNavigation');
    }
  }

  useEffect(() => {
    fetchData();
  }, [authorized]);

  return (
    <FlatList
      data={cards}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchData} />}
      renderItem={({ item }) => (
        <Pressable
          key={item.id}
          onPress={() => navigation.navigate('EventInfo', { eventId: item.id })}
        >
          <CardItem
            key={item.id}
            {...item}
          />
        </Pressable>
      )}
    />
  );
};

const MyEventsTab = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const { authorized } = useSnapshot(store);
  const [cards, setCards] = useState([]);
  const { isMe } = useUser();

  const fetchData = async () => {
    setLoading(true);
    const { data, ok, message } = await useQuery(event.getMeEvents());

    if (ok) {
      const newData = data.map((item) => ({
        id: item.id,
        event: item,
        name: item.name,
        date: dayjs(item.createDate).format('MMM D, HH:mm'),
        location: item.address.split(', ')[0],
        role: isMe(item.creator.id) ? 'owner' : '',
        finished: dayjs().isAfter(item.endDate),
        ticket: item.tickets[0],
        requests: item.guests.reduce((acc, next) => next.status = 'request' ? acc + 1 : acc, 0)
      }));
      setCards(newData);
      setLoading(false);
    } else {
      Toast.show({
        type: 'error',
        text1: message
      });
      setLoading(false);
      navigation.navigate('TabNavigation');
    }
  }

  useEffect(() => {
    fetchData();
  }, [authorized]);

  return (
    <View>
      <FlatList
        data={cards}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchData} />}
        renderItem={({ item }) => (
          <Pressable
            key={item.id}
            onPress={() => navigation.navigate('EventInfo', { eventId: item.id })}
          >
            <CardItem
              key={item.id}
              {...item}
            />
          </Pressable>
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
  marginBottom: '7%'
};

const Events = () => {
  const navigation = useNavigation();
  const [showBackdrop, setShowBackdrop] = useState(false);
  const [selectedSort, setSelectedSort] = useState({
    label: 'All',
    value: 'all'
  });

  const [radioButtons] = useState([
    {
      id: '1',
      label: 'All',
      value: 'all',
      containerStyle,
      selected: true
    },
    {
      id: '2',
      label: 'Favourites',
      value: 'favourites',
      containerStyle
    },
    {
      id: '3',
      label: 'Past',
      value: 'past',
      containerStyle
    },
    {
      id: '4',
      label: 'Future',
      value: 'future',
      containerStyle
    }
  ]);

  const [activeTab, setActiveTab] = useState({
    key: EnumEvents.DiscoverEvents,
    value: 'Go discover events'
  });
  const [routes] = React.useState([
    { key: 'allEvents', title: 'All events' },
    { key: 'myEvents', title: 'My events' }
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
        navigation.navigate('CreateEvent');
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
            justifyContent: 'space-between'
          }}
        >
          <AppText
            style={{
              color: '#000000',
              fontSize: 24,
              lineHeight: 28,
              fontWeight: '700'
            }}
          >
            Events
          </AppText>

          {activeTab.key === EnumEvents.DiscoverEvents && (
            <Pressable onPress={() => setShowBackdrop(false)}>
              <AppText
                style={{
                  fontWeight: '600',
                  textTransform: 'uppercase'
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
                    value: 'Go discover events'
                  }
                  : {
                    key: EnumEvents.CreateEvents,
                    value: 'Create event'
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
    color: '#4F4F4F'
  }
});

export default Events;
