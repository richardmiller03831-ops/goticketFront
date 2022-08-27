import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Wrapper } from '@Components/Wrapper';
import useQuery from '@Hooks/useQuery';
import { ticket as ticketQuery } from '@/server';
import Toast from 'react-native-toast-message';
import GlobalLoader from '@Components/GlobalLoader';
import { NotAuthorized } from '@Components/NotAuthorized';
import { NoTickets } from '@Screens/Tikets/NoTikets';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import { TicketCard } from '@Screens/Tikets/TicketCard';

const TicketsScreen = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unathorized, setUnathorized] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, message, ok, status } = await useQuery(
        ticketQuery.getMyTickets()
      );

      if (!ok) {
        setLoading(false);
        if (status === 401) {
          setUnathorized(true);
          return;
        }
        Toast.show({
          type: 'error',
          text1: message,
        });
      }
      console.log('data', data);
      setTickets(data);

      setLoading(false);
    })();
  }, []);

  if (loading) return <GlobalLoader />;

  if (unathorized)
    return (
      <View
        style={{
          height: '100%',
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <NotAuthorized />
      </View>
    );

  return (
    <SafeAreaView>
      <Wrapper style={{ marginTop: 0, paddingVertical: 28 }}>
        <HeaderNavigate
          style={{
            backgroundColor: 'inherit',
            height: 20,
          }}
          title='Tickets'
        />
        {tickets.length ? (
          <FlatList
            renderItem={({ item }) => <TicketCard item={item} />}
            keyExtractor={(item) => item.id}
            data={tickets}
          />
        ) : (
          <NoTickets />
        )}
      </Wrapper>
    </SafeAreaView>
  );
};

export default TicketsScreen;
