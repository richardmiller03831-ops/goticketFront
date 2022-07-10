import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";
import AppText from "../AppText";
import { HeaderNavigate } from "../Profile/HeaderNavigate";
import arrowBackIcon from "@Assets/arrowBackIcon.svg";
import { useNavigation } from "@react-navigation/native";
import { AppIconInput } from "../AppIconInput";

import searchIcon from "@Assets/searchIcon.svg";

export const CitySelect = () => {
  const [searchText, setSearchText] = useState("");
  const navigation = useNavigation();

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
            <AppText>City</AppText>
          </View>
        </HeaderNavigate>
      </View>
      <AppIconInput
        icon={searchIcon}
        onChangeText={setSearchText}
        value={searchText}
        placeholder="Find events in..."
      />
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
