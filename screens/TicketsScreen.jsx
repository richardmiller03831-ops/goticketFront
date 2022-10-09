import React, { useEffect, useState } from 'react';
import AppText from '@/components/AppText';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Wrapper } from '@/components/Wrapper';
import makeQuery from '@/helpers/makeQuery';
import { ticket as ticketQuery } from '@/server';
import Toast from 'react-native-toast-message';
import dayjs from 'dayjs';
import GlobalLoader from '@/components/GlobalLoader';
import { NotAuthorized } from '@/components/NotAuthorized';
import { useSnapshot } from 'valtio';
import { store } from '@/globalState';

const NoTickets = () => (
  <View style={{ display: 'flex', alignContent: 'center', marginTop: 40 }}>
    <View
      style={{
        height: 160,
        width: 160,
        marginLeft: 'auto',
        marginRight: 'auto',
        backgroundColor: '#C4C4C4',
        marginBottom: 32,
      }}
    />
    <AppText style={{ textAlign: 'center', color: '#4F4F4F' }}>
      Here will be your tickets. Go to the events and find something
    </AppText>
  </View>
);

const TicketCard = ({ item }) => {
  return (
    <View>
      <View
        style={{
          backgroundColor: '#F0F0F0',
          paddingHorizontal: 22,
          paddingVertical: 20,
          marginBottom: 10,
        }}
      >
        <View style={[styles.spaceBetween, styles.ticketTextBottom]}>
          <AppText size={12}>
            {dayjs(item.event.startDate).format('MMM Do YYYY, HH:mm')}
          </AppText>
          <AppText
            size={12}
            weight={500}
            style={{ textTransform: 'uppercase' }}
          >
            {item.status}
          </AppText>
        </View>
        <View style={[styles.spaceBetween, { marginBottom: 38 }]}>
          <AppText size={12}>{item.event.address}</AppText>
          <AppText size={12}>{item.type}</AppText>
        </View>
        <View style={[styles.flexEnd, styles.ticketTextBottom]}>
          <AppText size={12}>{item.currentCount}</AppText>
        </View>
        <View style={styles.flexEnd}>
          <View
            style={[styles.flexCenter, styles.alignCenter, { marginRight: 14 }]}
          >
            <AppText size={12} style={styles.ticketTextRight}>
              Service
            </AppText>
            <AppText weight={700}>$ {item.servicePrice || 0}</AppText>
          </View>
          <View style={[styles.flexCenter, styles.alignCenter]}>
            <AppText size={12} style={styles.ticketTextRight}>
              Tickets
            </AppText>
            <AppText weight={700}> ${item.price}</AppText>
          </View>
        </View>
      </View>
    </View>
  );
};

const TicketsScreen = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { authorized } = useSnapshot(store);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, message, ok, status } = await makeQuery(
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

      setTickets(data);
      setLoading(false);
    })();
  }, []);

  if (loading) return <GlobalLoader />;

  if (!authorized)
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
      <Wrapper
        style={{ marginTop: 0, paddingVertical: 28, paddingBottom: 120 }}
      >
        <View style={{ marginTop: 12, marginBottom: 15 }}>
          <AppText weight={700} size={24}>
            Tickets
          </AppText>
        </View>
        {tickets && tickets.length ? (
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

const styles = StyleSheet.create({
  spaceBetween: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexEnd: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  flexCenter: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  alignCenter: {
    alignItems: 'center',
  },
  ticketTextBottom: {
    marginBottom: 4,
  },
  ticketTextRight: {
    marginRight: 4,
  },
});
export default TicketsScreen;
