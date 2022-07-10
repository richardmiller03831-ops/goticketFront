import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  FlatList,
} from "react-native";
import AppText from "@Components/AppText";
import { Wrapper } from "@Components/Wrapper";
import arrowBackIcon from "@Assets/arrowBackIcon.svg";
import { SvgXml } from "react-native-svg";
import crash from "@Assets/crash.svg";
import { Like } from "@Components/Like";
import { SearchBackdrop } from "./SearchBackdrop";
import bottomArrowIcon from "@Assets/bottomArrowIcon.svg";
import { useNavigation } from "@react-navigation/native";
import { AppIconInput } from "../AppIconInput";

import searchIcon from "@Assets/searchIcon.svg";

const SearchCard = (props) => {
  const { name = "", date = "", location = "", img = null } = props;

  return (
    <View style={{ display: "flex", flexDirection: "column" }}>
      <View>{img ? <Image source={img} /> : <SvgXml xml={crash} />}</View>
      <View>
        <View style={styles.info}>
          <AppText weight={500} style={{ fontSize: 17 }}>
            {name}
          </AppText>

          <AppText style={styles.textInfo}>{date}</AppText>
          <AppText style={styles.textInfo}>{location}</AppText>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <Pressable onPress={() => alert("GO TO TICKETS")}>
              <AppText weight={500}>Go to tickets</AppText>
            </Pressable>
            <Like />
          </View>
        </View>
      </View>
    </View>
  );
};

const renderItem = ({ item }) => (
  <Wrapper>
    <SearchCard name={item.name} date={item.date} location={item.location} />
  </Wrapper>
);

export const HomeSearch = () => {
  const [selectedSort, setSelectedSort] = useState({
    label: "Relevance",
    value: "relevance",
  });

  const [showBackdrop, setShowBackdrop] = useState(false);
  const [searchText, setSearchText] = useState("");

  const [cards, setCards] = useState([
    {
      id: 1,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
    },
    {
      id: 2,
      name: "Rhythm Büro: Natura 2022",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
    },
    {
      id: 3,
      name: "Rhythm Büro: Natura 2023",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
    },
    {
      id: 4,
      name: "Rhythm Büro: Natura 2024",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
    },
    {
      id: 5,
      name: "Rhythm Büro: Natura 2024",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
    },
    {
      id: 6,
      name: "Rhythm Büro: Natura 2024",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
    },
  ]);

  const navigation = useNavigation();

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
            <AppText style={{ marginRight: 6 }}>Kharkiv</AppText>
            <SvgXml xml={bottomArrowIcon} />
          </Pressable>
        </HeaderNavigate>
        <Wrapper style={{ marginTop: 100 }}>
          <AppIconInput
            icon={searchIcon}
            onChangeText={setSearchText}
            value={searchText}
            placeholder="Search"
            style={{ marginBottom: 36 }}
          />
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <AppText weight={500}>10 000 events</AppText>
            <Pressable
              style={styles.centeredItem}
              onPress={() => setShowBackdrop(true)}
            >
              <AppText weight={500}>sort by: {selectedSort?.label}</AppText>
              <SvgXml xml={bottomArrowIcon} />
            </Pressable>
          </View>
          <FlatList
            data={cards}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
          />
        </Wrapper>
      </SafeAreaView>
      <SearchBackdrop
        showBackdrop={showBackdrop}
        setSelectedSort={setSelectedSort}
      />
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

// const [locations, setLocations] = useState([
//   { label: "Kharkiv", value: "kharkiv" },
//   { label: "Kiev", value: "kiev" },
//   { label: "Ukraine", value: "ukraine" },
// ]);
// const [selectedLocation, setSelectedLocation] = useState("kiev");

// const [sortMethods, setSortMethods] = useState([
//   { label: "Relevance", value: "relevance" },
//   { label: "New", value: "new" },
// ]);
/* <AppPicker
            items={locations}
            selectedValue={selectedLocation}
            onValueChange={setSelectedLocation}
            style={{
              color: "#000000",
              marginLeft: "auto",
              marginRight: "auto",
              borderWidth: 0,
            }}
          /> */
/* <AppPicker
              items={sortMethods}
              selectedValue={selectedSort}
              onValueChange={setSelectedSort}
              style={{
                color: "#000000",
                borderWidth: 0,
                height: 20,
              }}
            /> */
