import React, { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { HeaderNavigate } from "../../components/Profile/HeaderNavigate";
import { Avatar } from "../../components/Profile/Avatar";
import userIMG from "../../assets/User.png";
import { ButtonFollowing } from "../../components/Profile/ButtonFollowing";
import { TabsCustom } from "../../components/Tabs";
import { useNavigation } from "@react-navigation/native";
import { SceneMap } from "react-native-tab-view";
import AppText from "../../components/AppText";
import CardItem from "../../components/Profile/CardItem";

const EventsRoute = () => {
  const [cars, setCards] = useState([
    {
      id: 1,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      price: "$ 56",
    },
    {
      id: 2,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      price: "$ 56",
    },
    {
      id: 3,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      price: "$ 56",
    },
    {
      id: 4,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      price: "$ 56",
    },
    {
      id: 5,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      price: "$ 56",
    },
    {
      id: 6,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      price: "$ 56",
    },
    {
      id: 7,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      price: "$ 56",
    },
    {
      id: 8,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      price: "$ 56",
    },
  ]);
  return (
    <SafeAreaView>
      <ScrollView>
        {cars.map((item) => (
          <CardItem
            key={item.id}
            name={item.name}
            date={item.date}
            location={item.location}
            tickets={item.tickets}
            price={item.price}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const AboutRoute = () => (
  <AppText
    style={{
      marginTop: 40,
      color: "#BDBDBD",
      fontWeight: "400",
      fontSize: 14,
      lineHeight: 19,
    }}
  >
    Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor
    condimentum laciniaquis vel eros donec tortor condimentum. Vestibulum lorem
    sed risus ultricies tristique nulla aliquet. Tortor condimentum laciniaquis
    vel eros donec tortor condimentum. Vestibulum lorem sed risus ultricies
    tristique nulla aliquet. Tortor condimentum lacinia quis vel eros donec
    tortor condimentum.
  </AppText>
);

const OrganizerProfile = () => {
  const navigation = useNavigation();
  const [routes] = React.useState([
    { key: "events", title: "Events" },
    { key: "about", title: "About" },
  ]);

  const renderScene = SceneMap({
    events: EventsRoute,
    about: AboutRoute,
  });

  return (
    <View>
      <HeaderNavigate
        style={{ paddingHorizontal: "5%" }}
        arrowBack
        share
        onBack={() => navigation.navigate("Profile")}
      />
      <View style={styles.containerHeading}>
        <Avatar name="Emillia Clarke" img={userIMG} />
        <View style={styles.infoContent}>
          <Text style={styles.infoCount}>12 444 followers </Text>
          <ButtonFollowing onPress={() => alert("Following")} />
        </View>
      </View>
      <View style={{ marginTop: 20, paddingHorizontal: "5%" }}>
        <TabsCustom renderScene={renderScene} routes={routes} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  containerHeading: {
    display: "flex",
    alignItems: "center",
    marginTop: -40,
  },

  infoContent: {
    marginTop: 5,
    alignItems: "center",
    width: "100%",
  },

  infoCount: {
    fontWeight: "500",
    textAlign: "center",
    fontSize: 16,
    lineHeight: 19,
    color: "#5B5B5B",
  },
});

export default OrganizerProfile;
