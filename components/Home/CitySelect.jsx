import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";
import AppText from "../AppText";
import { HeaderNavigate } from "../Profile/HeaderNavigate";
import arrowBackIcon from "@Assets/arrowBackIcon.svg";

export const CitySelect = () => {
  return (
    <SafeAreaView>
      <View>
        <HeaderNavigate style={styles.headerNavigate}>
          <Pressable onPress={() => navigation.navigate("TabNavigation")}>
            <SvgXml xml={arrowBackIcon} />
          </Pressable>

          <View
            style={{
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            <AppText>Kharkiv</AppText>
          </View>
        </HeaderNavigate>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  centeredItem: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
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
});
