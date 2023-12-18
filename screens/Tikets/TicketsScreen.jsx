import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Wrapper } from '@Components/Wrapper';
import makeQuery from '@/helpers/makeQuery';
import { ticket as ticketQuery } from '@/server';
import Toast from 'react-native-toast-message';
import GlobalLoader from '@Components/GlobalLoader';
import { NotAuthorized } from '@Components/NotAuthorized';
import { NoTickets } from '@Screens/Tikets/NoTikets';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import { TicketCard } from '@Screens/Tikets/TicketCard';
import { store, useSnapshot } from '@/globalState';

const TicketsScreen = () => {
  const { user } = useSnapshot(store);

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unathorized, setUnathorized] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, message, ok, status } = await makeQuery(
        ticketQuery.getMyTickets()
      );

      console.log('data', data, message, ok, status);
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
        return;
      }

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
          backgroundColor: '#F6F6F6',
        }}
      >
        <NotAuthorized />
      </View>
    );


    const formatTickets = (tickets) => {
    return tickets.map((ticket) => ({
      id: ticket?.id || '',
      address: ticket?.event.address || '',
      endDate: ticket?.event.endDate,
      paymentStatus: user
        ? ticket?.guests?.find((guest) => guest.user.id === user.id)
            ?.paymentStatus
        : '',
      creatorName: `${ticket?.user?.name} ${ticket?.user?.surname}` || '',
      phone: ticket?.user?.phone || '',
      totalCount: ticket?.totalCount || '',
      currentCount: ticket?.currentCount || '',
      priceBonus: ticket?.serviceCharge || '',
      name: ticket?.event.name || '',
      type: ticket?.type || '',
      price: ticket?.currentPrice || '',

 
    }));
  }

  return (
    <SafeAreaView style={{ backgroundColor: '#F6F6F6', height: '100%' }}>
      <Wrapper
        style={{
          marginTop: 0,
          paddingVertical: 28,
          paddingBottom: 100,
        }}
      >
        <HeaderNavigate
          style={{
            backgroundColor: 'inherit',
            height: 20,
            marginBottom: 32,
          }}
          title='Tickets'
        />
        {tickets && tickets.length ? (
          <FlatList
            renderItem={({ item }) => (
              <TicketCard
                item={{
                  id: item.id,
                  address: item.address,
                  endDate: item.endDate,
                  paymentStatus: item.paymentStatus,
                  creatorName: item.creatorName,
                  phone: item.phone,
                  countTickets: item.countTickets,
                  priceBonus: item.priceBonus,
                  name: item.name,
                  type: item.type,
                  price: item.price,
                  totalCount: item.totalCount,
                  currentCount: item.currentCount,
                }}
              />
            )}
            keyExtractor={(item) => item.id}
            data={formatTickets(tickets)}
          />
        ) : (
          <NoTickets />
        )}
      </Wrapper>
    </SafeAreaView>
  );
};

export default TicketsScreen;
