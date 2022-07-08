import React from "react";
import { Image, StyleSheet, View } from "react-native";
import AppText from "../AppText";
import crash from "@Assets/crash.svg";
import { SvgXml } from "react-native-svg";

const CardItem = (props) => {
  const {
    name = "",
    date = "",
    location = "",
    tickets = "",
    price = "",
    img = crash,
  } = props;
  return (
    <View style={styles.container}>
      <View style={styles.containerImg}>
        <SvgXml xml={img} height="100%" />
      </View>
      <View style={styles.info}>
        <AppText style={styles.boldText}>{name}</AppText>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <View>
            <AppText style={styles.textInfo}>{date}</AppText>
            <AppText style={styles.textInfo}>{location}</AppText>
            <AppText style={[styles.textInfo, { fontSize: 13 }]}>
              Tickets: {tickets}
            </AppText>
          </View>
          <View>
            <AppText style={styles.boldText}>{price}</AppText>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginVertical: 10,
    justifyContent: "space-between",
  },
  containerImg: {
    width: 130,
  },

  info: {
    width: "auto",
    paddingRight: "5%",
    justifyContent: "space-between",
  },

  boldText: {
    color: "#4F4F4F",
    fontWeight: "500",
    fontSize: 16.5,
    lineHeight: 19,
  },

  textInfo: {
    marginTop: 3,
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 17,
    color: "#5B5B5B",
  },
});

export default CardItem;
