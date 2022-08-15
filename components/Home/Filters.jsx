import React, { useEffect, useState } from 'react';
import {
    Image,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet, Vibration,
    View,
} from 'react-native';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import closeICO from '@Assets/close.png';
import AppText from '@Components/AppText';
import { Wrapper } from '@/components/Wrapper';
import { useNavigation } from '@react-navigation/native';
import { Calendar } from 'react-native-calendars';
import getTimeForCalendar from '@Helpers/getTimeForCalendar';
import { Slider } from '@miblanchard/react-native-slider';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import { actions } from '@/actions';
import { store, useSnapshot } from '@/globalState';
import Selector from "@Components/Selector";
import { CheckBox, Button } from "@Components/UI";
import SliderContainer from "@Components/UI/SliderContainer";


const Block = ({ title, children, style }) => {
  return (
    <View style={[style, { marginVertical: 20 }]}>
      <AppText
        style={{
          fontSize: 24,
          fontWeight: '500',
          lineHeight: 28,
          color: '#4F4F4F',
        }}
      >
        {title}
      </AppText>
      {children}
    </View>
  );
};

const selectorDate = [
    'All',
    'Tomorrow',
    'Month'
]

const getMarkers = ({start, end, onHold, currentDate}) => {
    const dateDefault = {
        [currentDate]: {
            marked: true,
            type: 'custom',
        }
    }

    if (!start) {
        return dateDefault;
    }

    if (onHold) {
        return {...dateDefault, [start]: { color: "#FFDBAA", startingDay: true }}
    }

    if (!end) {
        return {...dateDefault, [start]: { selected: true, type: 'custom', customContainerStyle: {
            borderRadius: 10,
            backgroundColor: "#FF9100"
        },
                customTextStyle: { color: "#000" }}}
    }

    const styleRange = {
        borderRadius: 10,
        backgroundColor: '#FF9100',
    }

    let dateRange = {...dateDefault,
        [start]: {color: "#FF9100", startingDay: true,  customContainerStyle: styleRange},
        [end]: {color: "#FF9100", endingDay: true, customContainerStyle: styleRange}
    };

    let startDate = dayjs(start).startOf('day').add(1, 'days');
    const endDate = dayjs(end).startOf('day');
    while (endDate.isAfter(startDate)) {
        Object.assign(dateRange, { [startDate.format('YYYY-MM-DD')]: { selected: true, color: '#F6F6F6', customTextStyle: { color: "#000" } } });
        startDate = startDate.add(1, 'days');
    }

    return dateRange;
}

//Date
const DateBlock = ({ value: { dateType, date }, onChangeDateType, onChangeDate }) => {
  const [isOfTheEvent, setOfTheEvent] = useState(dateType.includes('start'));
  const [isOfAdding, setOfAdding] = useState(dateType.includes('creation'));
  const currentDate = getTimeForCalendar();
  const [selectedDate, setSelectedDate] = useState(date || currentDate);
  const [selectorDateValue, setSelectorDateValue] = useState(selectorDate[0]);

  const ofTheEvent = () => {
    setOfTheEvent((prev) => !prev);
  };

  const ofAdding = () => {
    setOfAdding((prev) => !prev);
  };

  useEffect(() => {
    onChangeDate(selectedDate)
  }, [selectedDate]);

  useEffect(() => {
    onChangeDateType(isOfTheEvent ? 'start, ' : '' + isOfAdding ? 'creation' : '')
  }, [isOfTheEvent, isOfAdding]);

  const setSelectorDate = (value) => {
      switch (value) {
          case 'All':
              setSelectedDate(null);
              break;
          case 'Tomorrow':
              setSelectedDate({start: dayjs(currentDate).add(1, 'days').format('YYYY-MM-DD')})
              break;
          case 'Month':
              setSelectedDate({start: currentDate, end:  dayjs(currentDate).add(30, 'days').format('YYYY-MM-DD')})
              break;
      }
      setSelectorDateValue(value);
  }


  return (
    <View>
      <View style={{ flexDirection: 'row', marginBottom: 28 }}>
        <View style={[styles.checkBoxContainer]}>
          <CheckBox
            onClick={ofTheEvent}
            isChecked={isOfTheEvent}
          />
          <AppText style={{ fontSize: 12, color: '#828282', marginLeft: 5 }}>
            of the event
          </AppText>
        </View>
        <View style={styles.checkBoxContainer}>
          <CheckBox
            onClick={ofAdding}
            isChecked={isOfAdding}
          />
          <AppText style={{ fontSize: 12, color: '#828282', marginLeft: 5 }}>
            of adding
          </AppText>
        </View>
      </View>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
          <Selector
            selectors={selectorDate}
            selectValue={selectorDateValue}
            onChange={setSelectorDate}
            styleButton={styles.selectorDateButton}
            styleContainer={styles.selectorDateContainer}
            styleItem={styles.selectorDateItem}
            styleActiveButton={styles.selectorDateButtonActive}
            styleActiveButtonText={styles.selectorDateTextActive}
          />
      </View>

      <Calendar
        minDate={isOfTheEvent && !isOfAdding ? currentDate : undefined}
        monthFormat={'MMMM yyyy'}
        current={currentDate}
        markingType={'period'}
        markedDates={getMarkers({currentDate, ...selectedDate})}
        theme={{
            todayDotColor: '#FF9100',
            arrowColor: '#000',
            dotColor: '#FF9100',
        }}
        disableAllTouchEventsForDisabledDays={true}
        renderHeader={(date) => {
          return (
            <View>
              <AppText>{dayjs(date).format('MMMM YYYY')}</AppText>
            </View>
          );
        }}
        enableSwipeMonths={true}
        onDayPress={(day) => {
          if (selectedDate?.onHold) {
              dayjs.extend(isSameOrAfter)
              if (dayjs(selectedDate.start).isSameOrAfter(day.dateString)) {
                  return;
              }
              setSelectedDate((prev) => ({...prev, end: day.dateString, onHold: false }))
          } else {
              setSelectedDate({ start: day.dateString });
          }

          setSelectorDateValue('');
        }}
        onDayLongPress={(day) => {
            setSelectedDate({ start: day.dateString, onHold: true })
            Vibration.vibrate(100)
        }}
      />
    </View>
  );
};

//Type of event
const TicketsOfEvent = ({ value, onChange }) => {
  const [checkBoxes, setCheckBoxes] = useState(
    [
      {
        id: 1,
        value: 'Music',
        active: false,
      },
      {
        id: 2,
        value: 'Concert',
        active: false,
      },
      {
        id: 3,
        value: 'Dance',
        active: false,
      },
      {
        id: 4,
        value: 'Education',
        active: false,
      },
      {
        id: 5,
        value: 'Conference',
        active: false,
      },
      {
        id: 6,
        value: 'Workshop',
        active: false,
      },
      {
        id: 7,
        value: 'Festival',
        active: false,
      },
      {
        id: 8,
        value: 'DJ-set',
        active: false,
      },
      {
        id: 9,
        value: 'Аrt',
        active: false,
      },
      {
        id: 10,
        value: 'Theater',
        active: false,
      },
      {
        id: 11,
        value: 'Cinema',
        active: false,
      },
      {
        id: 12,
        value: 'Exhibition',
        active: false,
      },
    ].map((item) =>
      value.includes(item.value) ? { ...item, active: true } : item
    )
  );

  const onlyInStock = (id) => {
    setCheckBoxes((prev) =>
      prev.map((element) =>
        element.id === id ? { ...element, active: !element.active } : element
      )
    );
  };

  useEffect(() => {
    if (onChange) {
      onChange(
        checkBoxes
          .filter((item) => item.active)
          .map((item) => item.value)
          .join(', ')
      );
    }
  }, [checkBoxes]);

  return (
    <View style={{ flexDirection: 'row', paddingTop: 18, flexWrap: 'wrap' }}>
      {checkBoxes.map((item) => (
        <View key={item.id} style={styles.checkBoxContainer}>
          <CheckBox
            onClick={() => onlyInStock(item.id)}
            isChecked={item.active}
          />
          <AppText style={{ fontSize: 12, color: '#828282', marginLeft: 14 }}>
            {item.value}
          </AppText>
        </View>
      ))}
    </View>
  );
};

// Place
const PlaceSlider = ({ value, onChange }) => {
  return (
    <View>
      <AppText style={styles.placeText}>
        show places near you at a distance, km
      </AppText>
      <AppText style={styles.placeText}>min —100m, max — 400m</AppText>
      <SliderContainer trackMarks={[100, 200, 300, 400]} sliderValue={value}>
        <Slider
          animateTransitions
          maximumTrackTintColor='#DCDCDC'
          maximumValue={400}
          minimumTrackTintColor='#FF9100'
          minimumValue={100}
          step={2}
          thumbTintColor='#FF9100'
          value={[value]}
          onSlidingComplete={(date) => onChange(date[0])}
          onValueChange={(date) => console.log(date)}
        />
      </SliderContainer>
    </View>
  );
};

//Tickets
const TicketsBlock = ({ value, onChange }) => {
  const onlyInStock = () => {
    onChange(!value);
  };

  return (
    <View style={{ flexDirection: 'row' }}>
      <View style={styles.checkBoxContainer}>
        <CheckBox
          onClick={onlyInStock}
          isChecked={value}
        />
        <AppText style={{ fontSize: 12, color: '#828282', marginLeft: 14 }}>
          only in stock
        </AppText>
      </View>
    </View>
  );
};

export const HomeFilters = () => {
  const navigation = useNavigation();
  const { filters: currFilters } = useSnapshot(store);
  const [filters, setFilters] = useState(
    currFilters || {
      place: 100,
      eventType: '',
      onlyInStock: false,
      dateType: '',
      date: null
    }
  );

  const changeFiltersValue = (newValue) => {
    setFilters((prev) => ({ ...prev, ...newValue }));
  };

  const addFilters = () => {
    actions.setFiltersForHome(filters);
    navigation.navigate('Home');
  };
  return (
    <SafeAreaView>
      <HeaderNavigate style={styles.headerNavigate}>
        <Pressable
          style={{ height: 14 }}
          onPress={() => navigation.navigate('Home')}
        >
          <Image style={{ height: '100%' }} source={closeICO} />
        </Pressable>
        <AppText
          style={{
            color: '#000000',
            fontWeight: '800',
            fontSize: 14,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Filter
        </AppText>
      </HeaderNavigate>
      <ScrollView>
        <Wrapper style={{ marginTop: 100 }}>
          <Block title='Date'>
            <DateBlock value={{ dateType: filters.dateType, date: filters.date }}
                       onChangeDateType={((value) => changeFiltersValue({ dateType: value }))}
                       onChangeDate={((value) => changeFiltersValue({ date: value?.start }))}
            />
          </Block>
          <Block title='Place'>
            <PlaceSlider
              value={filters.place}
              onChange={(value) => changeFiltersValue({ place: value })}
            />
          </Block>
          <Block title='Type of event'>
            <TicketsOfEvent
              value={filters.eventType}
              onChange={(value) => changeFiltersValue({ eventType: value })}
            />
          </Block>
          <Block title='Tickets'>
            <TicketsBlock
              value={filters.onlyInStock}
              onChange={(value) => changeFiltersValue({ onlyInStock: value })}
            />
          </Block>
          <Button onPress={addFilters}>Add filter</Button>
        </Wrapper>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerNavigate: {
    width: '100%',
    height: 100,
    alignItems: 'flex-end',
    paddingHorizontal: 25,
    paddingBottom: 25,
    position: 'absolute',
    zIndex: 2,
    backgroundColor: 'white',
  },
  sliderContainer: {
    marginHorizontal: 10
  },

  checkBoxWrapper: {
    width: '23.3%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    marginRight: 30,
  },
  checkBoxContainer: {
    width: '23.3%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    marginRight: 30,
  },
  placeText: {
    color: '#BDBDBD',
    fontSize: 14,
  },
  dateRange: {
    paddingVertical: 12,
    backgroundColor: '#C4C4C4',
    marginRight: 8,
    width: '31.5%',
    alignItems: 'center',
    color: '#000000',
  },
  selectorDateContainer: {
    justifyContent: "space-between"
  },
  selectorDateButton: {
    backgroundColor: '#F6F6F6',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 32,
      borderWidth: 0
  },
  selectorDateButtonActive: {
    backgroundColor: '#FF910025',
  },
  selectorDateTextActive: {
    color: '#FF9100'
  },
  selectorDateItem: {
      marginHorizontal: 5
  },
  selectedDateRange: {
    paddingVertical: 12,
    backgroundColor: '#D8D8D8',
    marginRight: 8,
    width: '31.5%',
    alignItems: 'center',
    color: '#828282',
  },
});
