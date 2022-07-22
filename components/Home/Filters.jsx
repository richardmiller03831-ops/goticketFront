import React, { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { NextButton } from '@Components/NextButton';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import closeICO from '@Assets/close.png';
import AppText from '@Components/AppText';
import { Wrapper } from '@/components/Wrapper';
import CheckBox from 'react-native-check-box';
import { useNavigation } from '@react-navigation/native';
import { Calendar } from 'react-native-calendars';

import getTimeForCalendar from '@Helpers/getTimeForCalendar';
import { Slider } from '@miblanchard/react-native-slider';
import dayjs from 'dayjs';
import { actions } from '@/actions';
import { store, useSnapshot } from '@/globalState';

const DEFAULT_VALUE = 100;
const borderWidth = 2;
const trackMarkStyles = StyleSheet.create({
  activeMark: {
    borderColor: 'red',
    borderWidth,
    left: -borderWidth / 2,
  },
  inactiveMark: {
    borderColor: 'grey',
    borderWidth,
    left: -borderWidth / 2,
  },
});

const SliderContainer = (props) => {
  const { caption, sliderValue, trackMarks } = props;
  const [value, setValue] = React.useState(
    sliderValue ? sliderValue : DEFAULT_VALUE
  );
  let renderTrackMarkComponent;

  if (trackMarks?.length && (!Array.isArray(value) || value?.length === 1)) {
    renderTrackMarkComponent = (index) => {
      const currentMarkValue = trackMarks[index];
      const currentSliderValue =
        value || (Array.isArray(value) && value[0]) || 0;
      const style =
        currentMarkValue > Math.max(currentSliderValue)
          ? trackMarkStyles.activeMark
          : trackMarkStyles.inactiveMark;
      return <View style={style} />;
    };
  }

  const renderChildren = () => {
    return React.Children.map(props.children, (child) => {
      if (!!child && child.type === Slider) {
        return React.cloneElement(child, {
          onValueChange: setValue,
          renderTrackMarkComponent,
          trackMarks,
          value,
        });
      }

      return child;
    });
  };

  return (
    <View style={styles.sliderContainer}>
      <View style={styles.titleContainer}>
        <AppText>{caption}</AppText>
        <AppText>{Array.isArray(value) ? value.join(' - ') : value}</AppText>
      </View>
      {renderChildren()}
    </View>
  );
};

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

//Date
const DateBlock = () => {
  const [isOfTheEvent, setOfTheEvent] = useState(false);
  const [isOfAdding, setOfAdding] = useState(false);

  const ofTheEvent = () => {
    setOfTheEvent((prev) => !prev);
  };

  const ofAdding = () => {
    setOfAdding((prev) => !prev);
  };

  const currentDate = getTimeForCalendar();

  return (
    <View>
      <View style={{ flexDirection: 'row', marginBottom: 28 }}>
        <View style={[styles.checkBoxContainer]}>
          <CheckBox
            checkedCheckBoxColor='#4F4F4F'
            onClick={ofTheEvent}
            isChecked={isOfTheEvent}
          />
          <AppText style={{ fontSize: 12, color: '#828282', marginLeft: 14 }}>
            of the event
          </AppText>
        </View>
        <View style={styles.checkBoxContainer}>
          <CheckBox
            checkedCheckBoxColor='#4F4F4F'
            onClick={ofAdding}
            isChecked={isOfAdding}
          />
          <AppText style={{ fontSize: 12, color: '#828282', marginLeft: 14 }}>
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
        <View style={styles.dateRange}>
          <AppText>All</AppText>
        </View>
        <View style={styles.selectedDateRange}>
          <AppText>Tomorrow</AppText>
        </View>
        <View style={styles.selectedDateRange}>
          <AppText>Month</AppText>
        </View>
      </View>

      <Calendar
        // Minimum date that can be selected, dates before minDate will be grayed out. Default = undefined

        minDate={isOfTheEvent && !isOfAdding ? currentDate : undefined}
        monthFormat={'MMMM yyyy'}
        current={'2022-07-13'}
        disableAllTouchEventsForDisabledDays={true}
        renderHeader={(date) => {
          console.log('DATE', date);
          return (
            <View>
              <AppText>{dayjs(date).format('MMMM YYYY')}</AppText>
            </View>
          );
        }}
        enableSwipeMonths={true}
        onDayPress={(day) => {
          console.log('selected day', day);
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
            checkedCheckBoxColor='#4F4F4F'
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
      <SliderContainer trackMarks={[100, 200, 300, 400]}>
        <Slider
          animateTransitions
          maximumTrackTintColor='#d3d3d3'
          maximumValue={400}
          minimumTrackTintColor='#1fb28a'
          minimumValue={100}
          step={2}
          thumbTintColor='#1a9274'
          value={[value]}
          onSlidingComplete={(date) => onChange(date[0])}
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
          checkedCheckBoxColor='#4F4F4F'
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
            <DateBlock />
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
          <NextButton onPress={addFilters}>Add filter</NextButton>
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
  selectedDateRange: {
    paddingVertical: 12,
    backgroundColor: '#D8D8D8',
    marginRight: 8,
    width: '31.5%',
    alignItems: 'center',
    color: '#828282',
  },
});
