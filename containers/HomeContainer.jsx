import React, { useState } from "react";
import { FlatList, View } from "react-native";
import { HomeCard } from "@Components/Home/HomeCard";
import { Wrapper } from "@Components/Wrapper";

const renderItem = ({ item }) => (
  <Wrapper style={{ marginTop: 0 }}>
    <HomeCard
      key={item.id}
      name={item.name}
      date={item.date}
      location={item.location}
      tickets={item.tickets}
      textInfo={item.textInfo}
      price={item.price}
    />
  </Wrapper>
);

export const HomeContainer = () => {
  const [data, setData] = useState([
    {
      id: 1,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      textInfo:
        "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
        "quis vel eros donec tortor condimentum.",
      price: "$ 56",
    },
    {
      id: 2,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      textInfo:
        "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
        "quis vel eros donec tortor condimentum.",
      price: "$ 56",
    },
    {
      id: 3,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      textInfo:
        "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
        "quis vel eros donec tortor condimentum.",
      price: "$ 56",
    },
    {
      id: 4,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      textInfo:
        "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
        "quis vel eros donec tortor condimentum.",
      price: "$ 56",
    },
    {
      id: 5,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      textInfo:
        "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
        "quis vel eros donec tortor condimentum.",
      price: "$ 56",
    },
    {
      id: 6,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      textInfo:
        "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
        "quis vel eros donec tortor condimentum.",
      price: "$ 56",
    },
    {
      id: 7,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      textInfo:
        "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
        "quis vel eros donec tortor condimentum.",
      price: "$ 56",
    },
    {
      id: 8,
      name: "Rhythm Büro: Natura 2021",
      date: "Jul 3th 2022, 19:99",
      location: "Kyiv, Soborna, 6",
      tickets: "1200/945",
      textInfo:
        "Vestibulum lorem sed risus ultricies tristique nulla aliquet. Tortor condimentum lacinia\n" +
        "quis vel eros donec tortor condimentum.",
      price: "$ 56",
    },
  ]);

  const [skeletonData] = useState([
    {
      id: 1,
      name: "",
      date: "",
      location: "",
      tickets: "",
      textInfo: "",
      price: "",
    },
  ]);

  return (
    <View style={{ marginTop: 60 }}>
      {/* <FlatList
        data={skeletonData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      /> */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};
