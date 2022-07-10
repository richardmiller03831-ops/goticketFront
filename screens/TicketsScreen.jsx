import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";

import locationIMG from "@Assets/location.png";
import searchIMG from "@Assets/search.png";
import filtersSVG from "@Assets/filters.svg";

import { HomeContainer } from "@/containers/HomeContainer";
import { FlatList } from "react-native-gesture-handler";
import { Image, Pressable, SafeAreaView, StyleSheet, TextInput, View } from "react-native";
import { NextButton } from "@Components/NextButton";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import closeICO from "@Assets/close.png";
import AppText from "@Components/AppText";
import { Wrapper } from "@/components/Wrapper";
import CheckBox from "react-native-check-box";
import optional from "@Assets/optional.svg";
import { SvgXml } from "react-native-svg";

function renderItem({ item }) {
  return (
  <Wrapper key={item.id} style={{ marginTop: 0 }}>
  <View style={styles.ticket}>
    <View>
      <View style={styles.inlineText}>
        <AppText style={styles.default}>{item.date}</AppText>
        <AppText style={styles.bold}>{item.status}</AppText>
      </View>
      <View style={styles.inlineText}>
        <AppText style={styles.default}>{item.address}</AppText>
        <AppText style={styles.default}>{item.type}</AppText>
      </View>
    </View>
    <View style={styles.flexEnd}>
      <AppText>{`${item.count}/${item.totalCount}`}</AppText>
      <View style={styles.inlineText}>
        <View style={{...styles.inlineText, ...styles.right20}}>
          <AppText style={styles.default}>Service </AppText>
          <AppText style={styles.bold}>$ {item.servicePrice} </AppText>
        </View>
        <View style={styles.inlineText}>
          <AppText style={styles.default}>Tickets </AppText>
          <AppText style={styles.bold}>$ {item.price} </AppText>
        </View>
      </View>
    </View>
  </View>
  </Wrapper>
  )
}

const TicketsScreen = () => {
  const [data, setData] = useState([
    {
      date: 'Jul 3th 2022, 19:00 2 hours',
      status: 'BOOKED',
      address: 'Kyiv, Soborna, 6',
      type: 'VIP',
      count: 1,
      totalCount: 2,
      servicePrice: 12,
      price: 56
    },
    {
      date: 'Jul 3th 2022, 19:00 2 hours',
      status: 'BOOKED',
      address: 'Kyiv, Soborna, 6',
      type: 'VIP',
      count: 1,
      totalCount: 2,
      servicePrice: 12,
      price: 56
    },
    {
      date: 'Jul 3th 2022, 19:00 2 hours',
      status: 'BOOKED',
      address: 'Kyiv, Soborna, 6',
      type: 'VIP',
      count: 1,
      totalCount: 2,
      servicePrice: 12,
      price: 56
    },
    {
      date: 'Jul 3th 2022, 19:00 2 hours',
      status: 'BOOKED',
      address: 'Kyiv, Soborna, 6',
      type: 'VIP',
      count: 1,
      totalCount: 2,
      servicePrice: 12,
      price: 56
    },
    {
      date: 'Jul 3th 2022, 19:00 2 hours',
      status: 'BOOKED',
      address: 'Kyiv, Soborna, 6',
      type: 'VIP',
      count: 1,
      totalCount: 2,
      servicePrice: 12,
      price: 56
    },
  ])

  return (
    <SafeAreaView>
      <HeaderNavigate style={styles.headerNavigate}>
        <AppText style={{ color: "#000000", fontWeight: "800", fontSize: 14 }}>
          Tickets
        </AppText>
      </HeaderNavigate>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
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
    zIndex: 2,
    backgroundColor: "white",
  },
  ticket: {
    backgroundColor: '#F0F0F0',
    minHeight: 125,
    padding: 10,
    justifyContent: "space-between",
    marginBottom: 15,
  },
  right20: {
    marginRight: 20
  },
  inlineText: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flexEnd: {
    alignItems: "flex-end",
  },
  bold: {
    lineHeight: 22,
    fontWeight: 'bold',
    color: '#5B5B5B'
  },
  default: {
    fontWeight: "400",
    fontSize: 12,
    color: "#5B5B5B",
  },
});

export default TicketsScreen;
