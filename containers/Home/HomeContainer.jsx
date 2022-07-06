import React from "react";
import { FlatList, Image, StyleSheet, View } from "react-native";
import { HomeCard } from "@Containers/Home/HomeCard";
import { Container } from "@Components/Container";

const DATA = [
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
];

export const HomeContainer = () => {
  const renderItem = ({ item }) => (
    <Container style={{ marginTop: 0 }}>
      <HomeCard
        key={item.id}
        name={item.name}
        date={item.date}
        location={item.location}
        tickets={item.tickets}
        textInfo={
          "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
          "quis vel eros donec tortor condimentum."
        }
        price={item.price}
      />
    </Container>
  );

  return (
    <View style={{ marginTop: 60 }}>
      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({});
