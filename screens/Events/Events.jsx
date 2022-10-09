import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { TabsCustom } from '@Components/Tabs';
import { useNavigation } from '@react-navigation/native';
import CardItem from '@Components/Profile/CardItem';
import AppText from '@Components/AppText';
import { Wrapper } from '@Components/Wrapper';
import makeQuery from '@/helpers/makeQuery';
import Toast from 'react-native-toast-message';
import { NextButton } from '@Components/NextButton';
import { SearchBackdrop } from '@Components/Home/SearchBackdrop';
import { event, ticket } from '@/server';
import dayjs from 'dayjs';
import useUser from '@Hooks/useUser';
import { useSnapshot } from 'valtio';
import { store } from '@/globalState';
import useFavorites from '@Hooks/useFavorites';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import { SvgXml } from 'react-native-svg';
import bottomArrowIcon from '@Assets/bottomArrowIcon.svg';
import InfoContainer from '@Containers/InfoContainer';
import emptyIcon from '@Assets/Empty.svg';
import unauthIcon from '@Assets/Unauth.svg';

const EnumEvents = {
  DiscoverEvents: 'discoverEvents',
  CreateEvents: 'createEvents',
};

const AllEventsTab = ({ sort }) => {
  const navigation = useNavigation();
  const { authorized, user } = useSnapshot(store);
  const [loading, setLoading] = useState(false);
  const [cards, setCards] = useState([]);
  const { favorites, getLike } = useFavorites();
  const { isMe } = useUser();

  const sortedCards = useMemo(() => {
    console.log('sort', sort);
    switch (sort.value) {
      case 'favorites': {
        return cards.filter((card) => getLike(card.id));
        break;
      }
      case 'past': {
        return cards.filter((card) => card.finished);
        break;
      }
      case 'future': {
        return cards.filter((card) => !card.finished);
        break;
      }
      default: {
        return cards;
        break;
      }
    }
  }, [cards, sort]);

  const fetchData = async () => {
    setLoading(true);
    const { data, ok, message } = await makeQuery(ticket.getMyTickets());
    const eventInTickets = data.map((item) => item.event.id);
    const uniqueEvent = [...new Set(favorites.concat(eventInTickets))];
    const favoritesData = await Promise.all(
      uniqueEvent.map((item) => makeQuery(event.getList(`?id=${item}`)))
    );
    const favoritesDataMap = favoritesData.map((item) => item.data);

    if (ok) {
      const newData = favoritesDataMap.map((item) => ({
        id: item.id,
        event: item,
        images: item.demoLinks,
        name: item.name,
        date: dayjs(item.createDate).format('MMM D, HH:mm'),
        location: item.address.split(', ')[0],
        role: isMe(item.creator?.id) ? 'owner' : '',
        finished: dayjs().isAfter(item.endDate),
        ticket: item.tickets[0],
        requests: item.guests?.reduce(
          (acc, next) => (next.status = 'request' ? acc + 1 : acc),
          0
        ),
      }));
      setCards(newData);
      setLoading(false);
    } else {
      Toast.show({
        type: 'error',
        text1: message,
      });
      setLoading(false);
      navigation.navigate('TabNavigation');
    }
  };

  useEffect(() => {
    fetchData();
  }, [authorized, user]);

  if (!authorized) {
    return (
      <InfoContainer
        imageType={'svg'}
        image={unauthIcon}
        title={'You need to sign in'}
        body={
          'To save events, buy tickets and leave reviews you need to sign in'
        }
      />
    );
  }

  return (
    <FlatList
      data={sortedCards}
      contentContainerStyle={{ minHeight: '100%' }}
      ListEmptyComponent={
        <InfoContainer
          imageType={'svg'}
          image={emptyIcon}
          title={'You don’t have any events yet'}
          body={'Вuy tickets and save events. Then you can find them here'}
        />
      }
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={fetchData} />
      }
      renderItem={({ item }) => <CardItem key={item.id} {...item} />}
    />
  );
};

const MyEventsTab = ({ sort }) => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const { authorized, user } = useSnapshot(store);
  const [cards, setCards] = useState([]);
  const { getLike } = useFavorites();
  const { isMe } = useUser();

  const sortedCards = useMemo(() => {
    console.log('sort', sort);
    switch (sort.value) {
      case 'favorites': {
        return cards.filter((card) => getLike(card.id));
        break;
      }
      case 'past': {
        return cards.filter((card) => card.finished);
        break;
      }
      case 'future': {
        return cards.filter((card) => !card.finished);
        break;
      }
      default: {
        return cards;
        break;
      }
    }
  }, [cards, sort]);

  const fetchData = async () => {
    setLoading(true);
    const { data, ok, message } = await makeQuery(event.getMeEvents());

    if (ok) {
      const newData = data.map((item) => ({
        id: item.id,
        event: item,
        name: item.name,
        images: item.demoLinks,
        date: dayjs(item.createDate).format('MMM D, HH:mm'),
        location: item.address.split(', ')[0],
        role: isMe(item.creator.id) ? 'owner' : '',
        finished: dayjs().isAfter(item.endDate),
        ticket: item.tickets[0],
        requests: item.guests.reduce(
          (acc, next) => (next.status = 'request' ? acc + 1 : acc),
          0
        ),
      }));
      setCards(newData);
      setLoading(false);
    } else {
      Toast.show({
        type: 'error',
        text1: message,
      });
      setLoading(false);
      navigation.navigate('TabNavigation');
    }
  };

  useEffect(() => {
    fetchData();
  }, [authorized, user]);

  return (
    <FlatList
      data={sortedCards}
      contentContainerStyle={{ minHeight: '100%' }}
      ListEmptyComponent={
        <InfoContainer
          imageType={'svg'}
          image={emptyIcon}
          title={'You don’t have any events yet'}
          body={'Create event and then you can find it here'}
        />
      }
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={fetchData} />
      }
      renderItem={({ item }) => <CardItem key={item.id} {...item} />}
    />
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
  const { authorized } = useSnapshot(store);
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
      label: 'Favorites',
      value: 'favorites',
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
        return <AllEventsTab sort={selectedSort} />;
      case 'myEvents':
        return <MyEventsTab sort={selectedSort} />;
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
      <>
        <Wrapper style={{ height: '90%' }}>
          <View>
            <HeaderNavigate
              style={{
                backgroundColor: '#FFF',
                height: 20,
                marginBottom: 20,
                justifyContent: 'center',
              }}
            >
              <Pressable
                style={{ flexDirection: 'row', alignItems: 'flex-end' }}
                onPress={() => setShowBackdrop(true)}
              >
                <AppText
                  style={{
                    color: '#000000',
                    fontSize: 18,
                    fontWeight: '700',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                  }}
                >
                  Events
                </AppText>
                <SvgXml width='15' height='15' xml={bottomArrowIcon} />
              </Pressable>
            </HeaderNavigate>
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
          {authorized && (
            <NextButton onPress={() => onClick(activeTab.key)}>
              {activeTab.value}
            </NextButton>
          )}
        </Wrapper>

        <SearchBackdrop
          setShowBackdrop={setShowBackdrop}
          showBackdrop={showBackdrop}
          setSelectedSort={setSelectedSort}
          values={radioButtons}
        />
      </>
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
