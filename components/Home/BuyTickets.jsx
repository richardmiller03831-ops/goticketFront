import React, { useState } from "react";
import { Image, Pressable, SafeAreaView, StyleSheet, TextInput, View } from "react-native";
import { NextButton } from "@Components/NextButton";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import closeICO from "@Assets/close.png";
import AppText from "@Components/AppText";
import { Wrapper } from "@/components/Wrapper";
import CheckBox from "react-native-check-box";
import { useNavigation } from "@react-navigation/native";
import AppInput from "../AppInput";
import bottomArrowIcon from "@Assets/bottomArrowIcon.svg";
import { SvgXml } from "react-native-svg";

export const BuyTickets = () => {
  const navigation = useNavigation();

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
          <View style={styles.textContainer}>
            <View style={styles.inlineText}>
              <AppText style={{...styles.textInfo, ...styles.right20}}>
                {"Jul 3th 2022, 19:00 2 hours "}
              </AppText>
              <AppText style={styles.textInfo}>{" Kyiv, Soborna, 6"}</AppText>
            </View>
            <AppText style={styles.textInfo}>Tickets: {"1200/945"}</AppText>
            <AppText style={styles.textInfo}>
              {"Sales end on Jul 1st, 2022 at 18:00"}
            </AppText>
          </View>
          <View>
            <View style={styles.ticket}>
              <View>
                <AppText style={styles.bold}>{'Rhythm Büro: Natura 2021'}</AppText>
                <View style={styles.inlineText}>
                <AppText style={styles.bold}>{'$ 56'}</AppText>
                <AppText style={styles.default}>{' + $4.98 Fee'}</AppText>
                </View>
              </View>
              <View style={styles.input}>
                <TextInput value={'1'} />
                <SvgXml xml={bottomArrowIcon} />
              </View>
            </View>

            <View style={styles.ticket}>
              <View>
                <AppText style={styles.bold}>{'Rhythm Büro: Natura 2021'}</AppText>
                <View style={styles.inlineText}>
                <AppText style={styles.bold}>{'$ 56'}</AppText>
                <AppText style={styles.default}>{' + $4.98 Fee'}</AppText>
                </View>
              </View>
              <View style={styles.input}>
                <TextInput value={'1'} />
                <SvgXml xml={bottomArrowIcon} />
              </View>
            </View>

            <View style={styles.ticket}>
              <View>
                <AppText style={styles.bold}>{'Rhythm Büro: Natura 2021'}</AppText>
                <View style={styles.inlineText}>
                <AppText style={styles.bold}>{'$ 56'}</AppText>
                <AppText style={styles.default}>{' + $4.98 Fee'}</AppText>
                </View>
              </View>
              <View style={styles.input}>
                <TextInput value={'1'} />
                <SvgXml xml={bottomArrowIcon} />
              </View>
            </View>

          </View>
        </Wrapper>
        <NextButton style={styles.button} onPress={() => navigation.navigate("BuyTickets2")}>
          Next
        </NextButton>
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
  textContainer: {
    paddingBottom: 15,
    borderBottomColor: "#E0E0E0",
    borderBottomWidth: 1,
  },
  inlineText: {
    flexDirection: "row",
  },
  right20: {
    marginRight: 20
  },
  textInfo: {
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 25,
    color: "#5B5B5B",
  },
  ticket: {
    paddingVertical: 15,
    borderBottomColor: "#E0E0E0",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bold: {
    lineHeight: 22,
    fontWeight: 'bold',
    color: '#5B5B5B'
  },
  default: {
    lineHeight: 22,
    color: '#5B5B5B'
  },
  input:{
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    borderWidth: 1
  },
  button: {
    margin: 25,
  }
});
