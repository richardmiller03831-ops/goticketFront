import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { HomeCard, HomeCardSkeleton } from '@Components/Home/HomeCard';
import { Wrapper } from '@Components/Wrapper';
import useQuery from '@/hooks/useQuery';
import { event } from '@/server';
import Toast from 'react-native-toast-message';
import GlobalLoader from '@/components/GlobalLoader';

const renderItem = ({ item }) => (
  <Wrapper key={item.id} style={{ marginTop: 0 }}>
    <HomeCard
      name={item.name}
      date={item.date}
      location={item.location}
      tickets={item.tickets}
      textInfo={item.textInfo}
      price={item.price}
      event={item.event}
      img={item.demoLinks}
    />
  </Wrapper>
);

const renderSkeletonItem = ({ item }) => (
  <Wrapper key={item.id} style={{ marginTop: 0 }}>
    <HomeCardSkeleton />
  </Wrapper>
);

export const HomeContainer = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, message, ok } = await useQuery(event.getList());
      if (!ok) {
        Toast.show({
          type: 'error',
          text1: message,
        });
        return;
      }

      const mappedData = data.map((item) => {
        return {
          id: item?.id || 'id:',
          name: item?.name || 'name',
          date: 'Jul 3th 2022, 19:99',
          location: 'Kyiv, Soborna, 6',
          tickets: item?.bank || 'tickets',
          textInfo: item?.fullDescription || 'textInfo',
          price: '12 $',
          event: item,
          demoLinks: item?.demoLinks || [],
        };
      });
      setData(mappedData);
      setLoading(false);
    })();
  }, []);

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
          renderItem={renderItem}
          keyExtractor={(item) => item?.id}
        />
      )}
    </View>
  );
};
