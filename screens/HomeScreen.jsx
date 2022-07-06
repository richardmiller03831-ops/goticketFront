import React from "react";
import { useNavigation } from "@react-navigation/native";
import { Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image, Pressable, StyleSheet, View } from "react-native";

import AppText from "@Components/AppText";
import locationIMG from "../assets/location.png";
import searchIMG from "../assets/search.png";
import filtersIMG from "../assets/filters.png";

import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import { HomeContainer } from "@Containers/Home/HomeContainer";

const screenWidth = Dimensions.get("window").width;

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView>
      <HeaderNavigate style={styles.headerNavigate}>
        <Pressable style={{ height: 19 }} onPress={() => alert("location")}>
          <Image style={{ height: "100%" }} source={locationIMG} />
        </Pressable>
        <AppText style={{ color: "#000000", fontWeight: "800", fontSize: 14 }}>
          Events
        </AppText>
        <Pressable style={{ height: 18 }} onPress={() => alert("search")}>
          <Image style={{ height: "100%" }} source={searchIMG} />
        </Pressable>
      </HeaderNavigate>
      <HomeContainer />
      <Pressable
        style={styles.buttonFilter}
        onPress={() => navigation.navigate("HomeFilters")}
      >
        <Image source={filtersIMG} />
      </Pressable>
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

  buttonFilter: {
    position: "absolute",
    bottom: 0,
    left: screenWidth / 2 - 90 / 2,
    width: 90,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#636366",
  },
});

export default HomeScreen;
