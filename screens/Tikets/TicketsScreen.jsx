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

      // setTickets(data);
      setTickets([
        {
          id: 300,
          name: 'VIP ticket',
          price: 31,
          preOrderPrice: 30,
          lastChancePrice: 31,
          serviceCharge: 2,
          totalCount: 30,
          currentCount: 10,
          type: 'VIP',
          canBeBooked: 30,
          event: {
            id: 24081991,
            name: 'Independence Day of Ukraine',
            startDate: '24.08.2022',
            endDate: '25.08.2022',
            createDate: '06.07.2022',
            shortDescription:
              'This is the main state holiday in modern Ukraine',
            fullDescription:
              'Independence Day of Ukraine is the main state holiday in modern Ukraine, celebrated on 24 August in commemoration of the Declaration of Independence of 1991',
            demoLinks: ['https://www.youtube.com/watch?v=d1YBv2mWll0'],
            type: ['Festival'],
            location: {
              lat: 35.7040744,
              lon: 139.5577317,
            },
            address: 'Kyiv',
            bank: 5555,
            isPrivate: false,
            isHidden: false,
            requiredAdditionalInfo: {
              isAgeRequired: true,
              minRequiredAge: 18,
              isSexRequired: false,
              isIDCodeRequired: false,
              isInstagramRequired: false,
            },
            tickets: ['string'],
            coupons: ['ZPFK'],
            creator: {
              id: 1337,
              name: 'Kirill',
              surname: 'Baranov',
              phone: '+380984556565',
              email: 'J3BA1T3D',
              birthdate: '25.01.1978',
              IDcode: '228',
              address: 'Kiyiv',
              location: {
                lat: 35.7040744,
                lon: 139.5577317,
              },
              instagram: 'https://www.instagram.com/zelenskiy_official/',
              aboutMe: 'I YouTube',
              sex: 'women',
              avatar: 'https://cutt.ly/aLyxInS',
              pushNotificationToken: 'YOUR NOTIFICATION TOKEN',
              payments: [],
              bankAccounts: [],
              events: [],
              guests: [],
            },
            guests: [
              {
                id: 256,
                status: true,
                paymentStatus: 'pending',
                isTicketUsed: true,
                user: {
                  id: 1337,
                  name: 'Kirill',
                  surname: 'Baranov',
                  phone: '+380984556565',
                  email: 'J3BA1T3D',
                  birthdate: '25.01.1978',
                  IDcode: '228',
                  address: 'Kiyiv',
                  location: {
                    lat: 35.7040744,
                    lon: 139.5577317,
                  },
                  instagram: 'https://www.instagram.com/zelenskiy_official/',
                  aboutMe: 'I YouTube',
                  sex: 'women',
                  avatar: 'https://cutt.ly/aLyxInS',
                  pushNotificationToken: 'YOUR NOTIFICATION TOKEN',
                  payments: [],
                  bankAccounts: [],
                  events: [],
                  guests: [],
                },
                event: 'string',
                ticket: 'string',
              },
            ],
          },
          guests: [
            {
              id: 256,
              status: true,
              paymentStatus: 'pending',
              isTicketUsed: true,
              user: {
                id: 1337,
                name: 'Kirill',
                surname: 'Baranov',
                phone: '+380984556565',
                email: 'J3BA1T3D',
                birthdate: '25.01.1978',
                IDcode: '228',
                address: 'Kiyiv',
                location: {
                  lat: 35.7040744,
                  lon: 139.5577317,
                },
                instagram: 'https://www.instagram.com/zelenskiy_official/',
                aboutMe: 'I YouTube',
                sex: 'women',
                avatar: 'https://cutt.ly/aLyxInS',
                pushNotificationToken: 'YOUR NOTIFICATION TOKEN',
                payments: [],
                bankAccounts: [],
                events: [],
                guests: [],
              },
              event: 'string',
              ticket: 'string',
            },
          ],
        },
      ]);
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
