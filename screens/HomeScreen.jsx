import { SafeAreaView } from "react-native-safe-area-context";
import AppText from "@Components/AppText";
import {
  FlatList,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import locationIMG from "../assets/location.png";
import searchIMG from "../assets/search.png";
import { Container } from "@Components/Container";
import { NextButton } from "@Components/NextButton";
import React from "react";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import { useNavigation } from "@react-navigation/native";
import shareIMG from "@Assets/share.png";
import { HomeContainer } from "@Containers/Home/HomeContainer";

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView>
      <HeaderNavigate
        style={{
          width: "100%",
          height: 100,
          alignItems: "flex-end",
          paddingHorizontal: 25,
          paddingBottom: 25,
          position: "absolute",
          zIndex: 2,
          backgroundColor: "white",
        }}
      >
        <Pressable style={{ height: 19 }} onPress={() => false}>
          <Image style={{ height: "100%" }} source={locationIMG} />
        </Pressable>
        <AppText style={{ color: "#000000", fontWeight: "800", fontSize: 14 }}>
          Events
        </AppText>
        <Pressable style={{ height: 18 }} onPress={() => false}>
          <Image style={{ height: "100%" }} source={searchIMG} />
        </Pressable>
      </HeaderNavigate>
      <HomeContainer />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default HomeScreen;
