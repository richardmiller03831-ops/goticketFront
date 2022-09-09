import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, View } from 'react-native';
import { Wrapper } from '@Components/Wrapper';
import AppText from '@Components/AppText';
import { SvgXml } from 'react-native-svg';
import closeIcon from '@Assets/close.svg';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import { useNavigation } from '@react-navigation/native';
import { Button, Calendar } from '@Components/UI';
import Selector from '../../components/UI/Selector';
import stylization from '@Helpers/stylization';
import getTimeForCalendar from '@Helpers/getTimeForCalendar';
import dayjs from 'dayjs';


const selectorDate = [
  'All',
  'Tomorrow',
  'Month'
];


const StatisticsFilter = () => {
  const currentDate = getTimeForCalendar();
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectorDateValue, setSelectorDateValue] = useState(selectorDate[0]);
  const navigation = useNavigation();


  const setSelectorDate = (value) => {
    switch (value) {
      case 'All':
        setSelectedDate(null);
        break;
      case 'Tomorrow':
        setSelectedDate({start: dayjs(currentDate).add(1, 'days').format('YYYY-MM-DD')})
        break;
      case 'Month':
        setSelectedDate({start: currentDate, end: dayjs(currentDate).add(30, 'days').format('YYYY-MM-DD')})
        break;
    }
    setSelectorDateValue(value);
  }

  return (
    <SafeAreaView>
      <Wrapper style={{ marginTop: 20 }}>
        <HeaderNavigate
          style={{
            backgroundColor: 'inherit',
            height: 20
          }}
        >
          <View style={{ width: 20 }} />
          <AppText
            style={{
              color: '#000000',
              fontSize: 18,
              fontWeight: '700',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            Calendar
          </AppText>
          <Pressable
            style={{ height: 8 }}
            onPress={() => navigation.goBack()}
          >
            <SvgXml xml={closeIcon} />
          </Pressable>
        </HeaderNavigate>
        <View style={{ height: '95%' }}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginVertical: 35
            }}
          >
            <Selector
              selectors={selectorDate}
              selectValue={selectorDateValue}
              onChange={setSelectorDate}
              size={'large'}
              fullWidth
              styleButton={styles.selectorDateButton}
            />
          </View>
          <Calendar
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            currentDate={currentDate}
            onDayPress={() => setSelectorDateValue('')}
          />
          <View style={{ justifyContent: 'flex-end', height: '40%' }}>
            <Button onPress={() => navigation.goBack()}>Add period</Button>
          </View>
        </View>
      </Wrapper>
    </SafeAreaView>
  );
};

const styles = stylization({
  selectorDateButton: {
    paddingHorizontal: 34
  }
});

export default StatisticsFilter;