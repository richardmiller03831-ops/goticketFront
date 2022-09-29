import React, { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Wrapper } from '@Components/Wrapper';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import AppText from '@Components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import stylization from '@Helpers/stylization';
import Card from '@Components/UI/Card/Card';
import Swiper from 'react-native-swiper';
import { SvgXml } from 'react-native-svg';
import ArrowRight from '@Assets/svg/ArrowRight.svg';
import ArrowLeft from '@Assets/svg/ArrowLeft.svg';
import Graphic from '@Components/Statistics/Graphic';
import { statistics } from '@/server';
import calendarIcon from '@Assets/svg/navigation/events.svg';
import GlobalLoader from '@Components/GlobalLoader';

const statisticsData = [
  {
    id: 1,
    title: 'Tickets',
    data: statistics.getTicketsData,
    graphics: [
      {
        id: 1,
        type: 'pie',
        label: 'Types of tickets',
        function: statistics.getTypeOfTickets
      },
      {
        id: 2,
        type: 'bar',
        label: 'Purchased tickets',
        function: statistics.getPurchasedTickets
      },
      {
        id: 3,
        type: 'pie',
        label: 'Prices',
        function: statistics.getPrices
      }
    ]
  },
  {
    id: 2,
    title: 'Guest',
    data: statistics.getGuestsData,
    graphics: [
      {
        id: 1,
        type: 'pie',
        label: 'Visitors',
        function: statistics.getGuestVisitors
      },
      {
        id: 2,
        type: 'pie',
        label: 'Gender',
        function: statistics.getGuestSex
      }
    ]
  }
];

const Statistics = () => {
  const [selectedStatistic, setSelectedStatistic] = useState(statisticsData[0]);
  const [selectedStatisticData, setSelectedStatisticData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const { params: { event } } = useRoute();

  const fetchData = async () => {
    setLoading(true);
    const data = await selectedStatistic.data(event.id);
    console.log('fetchData', data);
    setSelectedStatisticData(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [selectedStatistic]);

  const handleStatisticNext = () => {
    setSelectedStatistic((prev) => statisticsData[prev.id % statisticsData.length]);
  };

  const handleStatisticsPrev = () => {
    setSelectedStatistic((prev) => statisticsData[Math.abs(prev.id % statisticsData.length)]);
  };

  return (
    <SafeAreaView>
      <Wrapper style={{ marginTop: 20, height: '30%' }}>
        <View>
          <HeaderNavigate
            style={{
              backgroundColor: 'inherit',
              height: 20
            }}
            arrowBack
            onBack={() => navigation.goBack()}
          >
            <AppText
              style={{
                color: '#000000',
                fontSize: 18,
                fontWeight: '700',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
            >
              Statistics
            </AppText>
            <Pressable
              style={{ height: 18 }}
              onPress={() => navigation.navigate('StatisticsFilter')}
            >
              <SvgXml xml={calendarIcon} />
            </Pressable>
          </HeaderNavigate>
        </View>
        <Card style={{ marginTop: 30, padding: 20, position: 'relative' }}>
          <View>
            <View style={[styles.infoItem, { marginBottom: 10 }]}>
              <Pressable style={{ width: 24, height: 24, justifyContent: 'center', alignItems: 'center' }}
                         onPress={handleStatisticsPrev}>
                <SvgXml xml={ArrowLeft} width={12} height={12} />
              </Pressable>
              <AppText>{selectedStatistic.title}</AppText>
              <Pressable style={{ width: 24, height: 24, justifyContent: 'center', alignItems: 'center' }}
                         onPress={handleStatisticNext}>
                <SvgXml xml={ArrowRight} width={12} height={12} />
              </Pressable>
            </View>
            <View style={{ opacity: loading ? 0.5 : 1 }}>
              {selectedStatisticData?.length ? selectedStatisticData?.map((item) => (
                <View style={[styles.infoItem, { paddingVertical: 2 }]}>
                  <AppText>{item.label}</AppText>
                  <AppText>{item.value}</AppText>
                </View>
              )) : null}
              {loading ? <GlobalLoader absolute /> : null}
            </View>
          </View>
        </Card>
      </Wrapper>
      <Card style={styles.graphicContainer}>
        <View>
          <Swiper
            showsPagination={false}
          >
            {selectedStatistic.graphics?.map((graphic) => (
              <Graphic style={styles.slide} graphic={graphic} event={event} key={graphic.id} />
            ))}
          </Swiper>
        </View>
      </Card>
    </SafeAreaView>
  );
};

const styles = stylization({
  graphicContainer: {
    borderRadius: 30,
    alignItems: 'center',
    paddingVertical: 10,
    height: '78%',
    marginBottom: 0
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
});

export default Statistics;