import React, { useState } from "react";
import { Image, Pressable, SafeAreaView, StyleSheet, TextInput, View } from "react-native";
import { NextButton } from "@Components/NextButton";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import closeICO from "@Assets/close.png";
import AppText from "@Components/AppText";
import { Wrapper } from "@/components/Wrapper";
import CheckBox from "react-native-check-box";
import { useNavigation, useRoute } from "@react-navigation/native";
import AppInput from "../AppInput";
import optional from "@Assets/optional.svg";
import { SvgXml } from "react-native-svg";
import { event as eventServer } from "@/server";

export const BuyTickets3 = () => {
  const navigation = useNavigation();
  const { params: { event, tickets } } = useRoute()

  console.log('{ event, tickets }', { event, tickets })

  return (
    <SafeAreaView>
      <View style={styles.container}>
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
            Buy Tickets
          </AppText>
        </HeaderNavigate>
        <Wrapper style={styles.wrapper}>
          <View style={styles.ticket}>
            <View>
              <View style={styles.inlineText}>
                <AppText style={styles.default}>{'Jul 3th 2022, 19:00 2 hours'}</AppText>
                <AppText style={styles.bold}>{'BOOKED'}</AppText>
              </View>
              <View style={styles.inlineText}>
                <AppText style={styles.default}>{'Kyiv, Soborna, 6'}</AppText>
                <AppText style={styles.default}>{'VIP'}</AppText>
              </View>
            </View>
            <View style={styles.flexEnd}>
              <AppText>{'1/2'}</AppText>
              <View style={styles.inlineText}>
                <View style={{...styles.inlineText, ...styles.right20}}>
                  <AppText style={styles.default}>Service </AppText>
                  <AppText style={styles.bold}>$ {12} </AppText>
                </View>
                <View style={styles.inlineText}>
                  <AppText style={styles.default}>Tickets </AppText>
                  <AppText style={styles.bold}>$ {56} </AppText>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.payBlock}>
            <AppText style={styles.bold}>Pay online</AppText>
            <AppText style={{...styles.default, ...styles.descText}}>You can buy tickets online and after confirmation of the purchase by the organizer you can find them in the "Tickets" </AppText>
            <View style={styles.inlineText}>
              <AppText style={styles.priceText}>Price</AppText>
              <View style={styles.inlineText}>
                <AppText style={styles.priceText}>$ {567}</AppText>
                <AppText style={styles.default}>+ $ {45} Fee</AppText>
              </View>
            </View>
            <NextButton onPress={() => eventServer.buyTickets({id: event.id, tickets: tickets.map(({id, count = 1}) => ({id, count}))})}>Buy tickets</NextButton>
          </View>
          <View style={styles.payBlock}>
            <AppText style={styles.bold}>Pay cash</AppText>
            <AppText style={{...styles.default, ...styles.descText}}>You can book tickets and pay in cash at the entrance on the day of the event. Online you only need to pay for the booking</AppText>
            <View style={styles.inlineText}>
              <AppText style={styles.priceText}>Price</AppText>
              <View style={styles.inlineText}>
                <AppText style={styles.priceText}>$ {45} Fee</AppText>
                <AppText style={styles.default}>+ $ {567} Cash</AppText>
              </View>
            </View>
            <NextButton style={styles.boockButton} textStyle={styles.boockButtonText}>Book tickets</NextButton>
          </View>
        </Wrapper>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    justifyContent: "space-between",
  },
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
  wrapper: {
    marginTop: 100,
    margin: 10,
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
  payBlock: {
    padding: 10,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 15
  },
  descText: {
    color: '#BDBDBD',
    marginVertical: 5
  },
  priceText: {
    fontSize: 12,
    color: "#5B5B5B",
    fontWeight: 'bold',
    marginBottom: 7
  },
  boockButton: {
    backgroundColor: '#BDBDBD',
  },
  boockButtonText: {
    fontWeight: 'bold',
    color: '#4F4F4F'
  }
});
