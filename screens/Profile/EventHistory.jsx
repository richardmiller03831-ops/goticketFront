import React, { useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, View } from "react-native";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import { TabsCustom } from "@Components/Tabs";
import { useNavigation } from "@react-navigation/native";
import CardItem from "@Components/Profile/CardItem";
import { SceneMap } from "react-native-tab-view";
import AppText from "@Components/AppText";
import { Wrapper } from "@Components/Wrapper";
import { Like } from "@Components/Like";

const AllEventsTab = () => {
  const navigation = useNavigation();
  const [cards, setCards] = useState([
    {
      id: 1,
      name: "Rhythm Büro: Natura 2022",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      reviews: "100",
    },
    {
      id: 2,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      reviews: "100",
    },
  ]);

  return cards.map((item) => (
    <Pressable onPress={() => navigation.navigate("SelectedEvents")}>
      <CardItem
        key={item.id}
        name={item.name}
        date={item.date}
        location={item.location}
      >
        <View style={{ marginTop: 5 }}>
          <Pressable onPress={() => alert("view reviews")}>
            <AppText style={styles.viewReviews}>view reviews</AppText>
          </Pressable>
          <Like
            style={{ paddingTop: 0, marginTop: -5, right: 0 }}
            onPress={() => alert("like")}
          />
        </View>
      </CardItem>
    </Pressable>
  ));
};

const MyEventsTab = () => {
  const [cards, setCards] = useState([
    {
      id: 1,
      name: "Rhythm Büro: Natura 2022",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      reviews: "100",
    },
    {
      id: 2,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      reviews: "100",
    },
  ]);

  return cards.map((item) => (
    <CardItem
      key={item.id}
      name={item.name}
      date={item.date}
      location={item.location}
      values={{ name: "Reviews", value: item.reviews }}
      deleteButton
      onDelete={() => alert("red")}
    />
  ));
};

const EventHistory = () => {
  const [routes] = React.useState([
    { key: "allEvents", title: "All events" },
    { key: "myEvents", title: "My events" },
  ]);

  const renderScene = SceneMap({
    allEvents: AllEventsTab,
    myEvents: MyEventsTab,
  });

  return (
    <Wrapper>
      <View style={{ marginBottom: 32 }}>
        <HeaderNavigate
          style={{
            backgroundColor: "inherit",
            height: 20,
            marginBottom: 21,
          }}
          arrowBack
          onBack={() => navigation.navigate("Profile")}
        />
        <AppText
          style={{
            color: "#000000",
            fontSize: 24,
            lineHeight: 28,
            fontWeight: "700",
          }}
        >
          Event history
        </AppText>
      </View>

      <SafeAreaView>
        <View style={{ marginTop: 20 }}>
          <TabsCustom renderScene={renderScene} routes={routes} />
        </View>
      </SafeAreaView>
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  viewReviews: {
    fontWeight: "600",
    fontSize: 12.843,
    lineHeight: 17,
    letterSpacing: 0.183471,
    textTransform: "uppercase",
    color: "#4F4F4F",
  },
});

export default EventHistory;
