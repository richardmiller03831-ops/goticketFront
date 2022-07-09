import React, { useState } from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { NextButton } from "@Components/NextButton";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import closeICO from "@Assets/close.png";
import AppText from "@Components/AppText";
import { Wrapper } from "@/components/Wrapper";
import CheckBox from "react-native-check-box";
import { useNavigation } from "@react-navigation/native";
import { Calendar } from "react-native-calendars";
import Slider from "@react-native-community/slider";

import getTimeForCalendar from "@Helpers/getTimeForCalendar";

const Block = ({ title, children, style }) => {
  return (
    <View style={[style, { marginVertical: 20 }]}>
      <AppText
        style={{
          fontSize: 24,
          fontWeight: "500",
          lineHeight: 28,
          color: "#4F4F4F",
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
      <View style={{ flexDirection: "row" }}>
        <View style={styles.checkBoxContainer}>
          <CheckBox
            checkedCheckBoxColor="#4F4F4F"
            onClick={ofTheEvent}
            isChecked={isOfTheEvent}
          />
          <AppText style={{ fontSize: 12, color: "#828282", marginLeft: 14 }}>
            of the event
          </AppText>
        </View>
        <View style={styles.checkBoxContainer}>
          <CheckBox
            checkedCheckBoxColor="#4F4F4F"
            onClick={ofAdding}
            isChecked={isOfAdding}
          />
          <AppText style={{ fontSize: 12, color: "#828282", marginLeft: 14 }}>
            of adding
          </AppText>
        </View>
      </View>
      <Calendar
        // Minimum date that can be selected, dates before minDate will be grayed out. Default = undefined
        minDate={isOfTheEvent && !isOfAdding ? currentDate : undefined}
        monthFormat={"MMMM yyyy"}
        disableAllTouchEventsForDisabledDays={true}
        // renderHeader={(date) => { // date = 2022-07-09T08:04:31.253Z
        //   console.log("DATE", date);
        //   return (
        //     <View>
        //       <AppText>tester</AppText>
        //     </View>
        //   );
        // }}
        enableSwipeMonths={true}
      />
    </View>
  );
};

//Type of event
const TicketsOfEvent = () => {
  const [checkBoxes, setCheckBoxes] = useState([
    {
      id: 1,
      value: "Music",
      active: false,
    },
    {
      id: 2,
      value: "Concert",
      active: false,
    },
    {
      id: 3,
      value: "Dance",
      active: false,
    },
    {
      id: 4,
      value: "Education",
      active: false,
    },
    {
      id: 5,
      value: "Conference",
      active: false,
    },
    {
      id: 6,
      value: "Workshop",
      active: false,
    },
    {
      id: 7,
      value: "Festival",
      active: false,
    },
    {
      id: 8,
      value: "DJ-set",
      active: false,
    },
    {
      id: 9,
      value: "Аrt",
      active: false,
    },
    {
      id: 10,
      value: "Theater",
      active: false,
    },
    {
      id: 11,
      value: "Cinema",
      active: false,
    },
    {
      id: 12,
      value: "Exhibition",
      active: false,
    },
  ]);

  const onlyInStock = (id) => {
    setCheckBoxes((prev) =>
      prev.map((element) =>
        element.id === id ? { ...element, active: !element.active } : element
      )
    );
  };

  return (
    <View style={{ flexDirection: "row", paddingTop: 18, flexWrap: "wrap" }}>
      {checkBoxes.map((item) => (
        <View key={item.id} style={styles.checkBoxContainer}>
          <CheckBox
            checkedCheckBoxColor="#4F4F4F"
            onClick={() => onlyInStock(item.id)}
            isChecked={item.active}
          />
          <AppText style={{ fontSize: 12, color: "#828282", marginLeft: 14 }}>
            {item.value}
          </AppText>
        </View>
      ))}
    </View>
  );
};

const PlaceSlider = () => {
  return (
    <View>
      <AppText style={styles.placeText}>
        show places near you at a distance, km
      </AppText>
      <AppText style={styles.placeText}>min —100m, max — 400m</AppText>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={0}
        maximumValue={1}
        minimumTrackTintColor="#FFFFFF"
        maximumTrackTintColor="#000000"
      />
    </View>
  );
};

//Tickets
const TicketsBlock = () => {
  const [isOnlyInStock, setOnlyInStock] = useState(false);

  const onlyInStock = () => {
    setOnlyInStock((prev) => !prev);
  };

  return (
    <View style={{ flexDirection: "row" }}>
      <View style={styles.checkBoxContainer}>
        <CheckBox
          checkedCheckBoxColor="#4F4F4F"
          onClick={onlyInStock}
          isChecked={isOnlyInStock}
        />
        <AppText style={{ fontSize: 12, color: "#828282", marginLeft: 14 }}>
          only in stock
        </AppText>
      </View>
    </View>
  );
};

export const HomeFilters = () => {
  const navigation = useNavigation();

  const addFilters = () => {
    alert("addFilters");
  };
  return (
    <SafeAreaView>
      <HeaderNavigate style={styles.headerNavigate}>
        <Pressable
          style={{ height: 14 }}
          onPress={() => navigation.navigate("Home")}
        >
          <Image style={{ height: "100%" }} source={closeICO} />
        </Pressable>
        <AppText
          style={{
            color: "#000000",
            fontWeight: "800",
            fontSize: 14,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Filter
        </AppText>
      </HeaderNavigate>
      <ScrollView>
        <Wrapper style={{ marginTop: 100 }}>
          <Block title="Date">
            <DateBlock />
          </Block>
          <Block title="Place">
            <PlaceSlider />
          </Block>
          <Block title="Type of event">
            <TicketsOfEvent />
          </Block>
          <Block title="Tickets">
            <TicketsBlock />
          </Block>
          <NextButton onPress={addFilters}>Add filter</NextButton>
        </Wrapper>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerNavigate: {
    width: "100%",
    height: 100,
    alignItems: "flex-end",
    paddingHorizontal: 25,
    paddingBottom: 25,
    position: "absolute",
    zIndex: 2,
    backgroundColor: "white",
  },

  checkBoxWrapper: {
    width: "23.3%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 22,
    marginRight: 30,
  },
  checkBoxContainer: {
    width: "23.3%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 22,
    marginRight: 30,
  },
  placeText: {
    color: "#BDBDBD",
    fontSize: 14,
  },
});
