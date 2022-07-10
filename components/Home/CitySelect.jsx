import React, { useState } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";
import AppText from "../AppText";
import { HeaderNavigate } from "../Profile/HeaderNavigate";
import arrowBackIcon from "@Assets/arrowBackIcon.svg";
import { useNavigation } from "@react-navigation/native";
import { AppIconInput } from "../AppIconInput";
import gpsIcon from "@Assets/gpsIcon.svg";

import { Wrapper } from "@Components/Wrapper";
import bottomArrowIcon from "@Assets/bottomArrowIcon.svg";

const renderItem = ({ item }) => {
  return (
    <View style={{ marginBottom: 20 }}>
      <View>
        <AppText weight={500} style={{ fontSize: 24 }}>
          {item.city}
        </AppText>
      </View>
      <View>
        <AppText style={{ color: "#828282" }}>
          {item.city}, {item.country}
        </AppText>
      </View>
    </View>
  );
};

import searchIcon from "@Assets/searchIcon.svg";
import { Divider } from "@react-native-material/core";
export const CitySelect = () => {
  const [searchText, setSearchText] = useState("");
  const navigation = useNavigation();
  const [popularLocations, setPopularLocations] = useState([
    {
      id: 1,
      city: "Kharkiv",
      country: "Kiev",
    },
    {
      id: 2,
      city: "Tashkent",
      country: "Uzbekistan",
    },
    {
      id: 3,
      city: "London",
      country: "United Kingdom",
    },
    {
      id: 4,
      city: "Washington",
      country: "United States",
    },
    {
      id: 5,
      city: "New York",
      country: "United States",
    },
  ]);

  return (
    <>
      <SafeAreaView>
        <HeaderNavigate style={styles.headerNavigate}>
          <Pressable onPress={() => navigation.navigate("TabNavigation")}>
            <SvgXml xml={arrowBackIcon} />
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate("CitySelect")}
            style={[
              styles.centeredItem,
              {
                marginLeft: "auto",
                marginRight: "auto",
              },
            ]}
          >
            <AppText style={{ marginRight: 6 }}>City</AppText>
          </Pressable>
        </HeaderNavigate>
        <Wrapper style={{ marginTop: 100 }}>
          <AppIconInput
            icon={searchIcon}
            onChangeText={setSearchText}
            value={searchText}
            placeholder="Find events in..."
            style={{ marginBottom: 36 }}
          />
          <View
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "row",
            }}
          >
            <AppText style={{ fontSize: 14 }}>Use current location</AppText>
            <SvgXml xml={gpsIcon} />
          </View>

          <Divider style={{ marginTop: 28, marginBottom: 28 }} />

          <AppText weight={500} style={{ marginBottom: 20 }}>
            Popular locations
          </AppText>
          <FlatList
            data={popularLocations}
            renderItem={renderItem}
            keyExtractor={(item) => item?.id}
          />
        </Wrapper>
      </SafeAreaView>
    </>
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

  textInfo: {
    marginTop: 3,
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 17,
    color: "#5B5B5B",
  },
});
