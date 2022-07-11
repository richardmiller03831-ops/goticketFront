import React, { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { HomeCard, HomeCardSkeleton } from "@Components/Home/HomeCard";
import { Wrapper } from "@Components/Wrapper";
import useQuery from "@/hooks/useQuery";
import { event } from "@/server";
import Toast from "react-native-toast-message";
import GlobalLoader from "@/components/GlobalLoader";

const renderItem = ({ item }) => (
  <Wrapper key={item.id} style={{ marginTop: 0 }}>
    <HomeCard
      name={item.name}
      date={item.date}
      location={item.location}
      tickets={item.tickets}
      textInfo={item.textInfo}
      price={item.price}
      event={item.event}
    />
  </Wrapper>
);

const renderSkeletonItem = ({ item }) => (
  <Wrapper key={item.id} style={{ marginTop: 0 }}>
    <HomeCardSkeleton />
  </Wrapper>
);

export const HomeContainer = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    (async () => {
      const { data, message, ok } = await useQuery(event.getList());
      console.log({ data, message, ok });

      if (!ok) {
        Toast.show({
          type: "error",
          text1: message,
        });
        return;
      }

      const mappedData = data.map((item) => {
        return {
          id: item?.id || "id:",
          name: item?.name || "name",
          date: "Jul 3th 2022, 19:99",
          location: "Kyiv, Soborna, 6",
          tickets: item?.bank || "tickets",
          textInfo: item?.fullDescription || "textInfo",
          price: "12 $",
          event: item,
        };
      });
      setData(mappedData);
    })();
  }, []);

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
      {data.length ? (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item?.id}
        />
      ) : (
        <FlatList
          data={[{ id: 1 }, { id: 2 }]}
          renderItem={renderSkeletonItem}
          keyExtractor={(item) => item.id}
        />
      )}
    </View>
  );
};
