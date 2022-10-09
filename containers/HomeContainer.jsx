import React, { useEffect, useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { HomeCard, HomeCardSkeleton } from '@Components/Home/HomeCard';
import { Wrapper } from '@Components/Wrapper';
import makeQuery from '@/helpers/makeQuery';
import { event } from '@/server';
import Toast from 'react-native-toast-message';
import dayjs from 'dayjs';
import { store, useSnapshot } from '@/globalState';
import objectToQuery from '@Helpers/objectToQuery';

const renderItem = ({ item }) => (
  <Wrapper key={item.id} style={{ marginTop: 0 }}>
    <HomeCard {...item} />
  </Wrapper>
);

const renderSkeletonItem = ({ item }) => (
  <Wrapper key={item.id} style={{ marginTop: 0 }}>
    <HomeCardSkeleton />
  </Wrapper>
);

export const HomeContainer = () => {
  const { filters, userCurrentLocation } = useSnapshot(store);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // TODO: remove this const
  const ACTIVE_PLACE = false;

  const fetchData = async () => {
    setLoading(true);
    const params = filters
      ? objectToQuery({
          onlyInStock: filters.onlyInStock,
          eventType: filters.eventType,
          dateType: filters.dateType,
          dateFrom: filters.dateFrom,
          dateTo: filters.dateTo,
          ...(userCurrentLocation && ACTIVE_PLACE
            ? {
                placeNearInMeters: filters.place,
                userLocation: userCurrentLocation,
              }
            : {}),
        })
      : '';
    const { data, message, ok } = await makeQuery(event.getList(params));
    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });
      return;
    }
    const mappedData = data.map((item) => {
      const currTicket = item?.tickets[0];
      return {
        id: item?.id || 'id:',
        name: item?.name || 'name',
        date: dayjs(item?.endDate).format('MMM D, HH:mm'),
        location: item?.address,
        totalTicketsCount: currTicket?.totalCount,
        currentTicketsCount: currTicket?.currentCount,
        textInfo: item?.shortDescription,
        price: `$ ${currTicket?.currentPrice}`,
        event: item,
        imgs: item?.demoLinks || [],
        taxes: currTicket?.serviceCharge,
      };
    });
    setData(mappedData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [filters]);

  return (
    <View style={{ marginTop: 78 }}>
      {loading ? (
        <FlatList
          data={[{ id: 1 }, { id: 2 }]}
          renderItem={renderSkeletonItem}
          keyExtractor={(item) => item.id}
        />
      ) : (
        <FlatList
          data={data}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchData} />
          }
          renderItem={renderItem}
          keyExtractor={(item) => item?.id}
        />
      )}
    </View>
  );
};
