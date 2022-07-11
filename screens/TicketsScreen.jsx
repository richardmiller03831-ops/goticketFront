import React, { useEffect, useState } from "react";
import AppText from "@/components/AppText";
import { FlatList, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Wrapper } from "@/components/Wrapper";
import useQuery from "@/hooks/useQuery";
import { ticket as ticketQuery } from "@/server";
import Toast from "react-native-toast-message";

const NoTickets = () => (
  <View style={{ display: "flex", alignContent: "center", marginTop: 40 }}>
    <View
      style={{
        height: 160,
        width: 160,
        marginLeft: "auto",
        marginRight: "auto",
        backgroundColor: "#C4C4C4",
        marginBottom: 32,
      }}
    />
    <AppText style={{ textAlign: "center", color: "#4F4F4F" }}>
      Here will be your tickets. Go to the events and find something
    </AppText>
  </View>
);

const TicketCard = ({ item }) => {
  const {
    date = "",
    status = "",
    location = "",
    type = "",
    count = "",
    servicePrice = "",
    ticketPrice = "",
  } = item;
  return (
    <View>
      <View
        style={{
          backgroundColor: "#F0F0F0",
          paddingHorizontal: 22,
          paddingVertical: 20,
          marginBottom: 10,
        }}
      >
        <View style={[styles.spaceBetween, styles.ticketTextBottom]}>
          <AppText size={12}>{date}</AppText>
          <AppText
            size={12}
            weight={500}
            style={{ textTransform: "uppercase" }}
          >
            {status}
          </AppText>
        </View>
        <View style={[styles.spaceBetween, { marginBottom: 38 }]}>
          <AppText size={12}>{location}</AppText>
          <AppText size={12}>{type}</AppText>
        </View>
        <View style={[styles.flexEnd, styles.ticketTextBottom]}>
          <AppText size={12}>{count}</AppText>
        </View>
        <View style={styles.flexEnd}>
          <View
            style={[styles.flexCenter, styles.alignCenter, { marginRight: 14 }]}
          >
            <AppText size={12} style={styles.ticketTextRight}>
              Service
            </AppText>
            <AppText weight={700}>$ {servicePrice}</AppText>
          </View>
          <View style={[styles.flexCenter, styles.alignCenter]}>
            <AppText size={12} style={styles.ticketTextRight}>
              Tickets
            </AppText>
            <AppText weight={700}>$ ${ticketPrice}</AppText>
          </View>
        </View>
      </View>
    </View>
  );
};

const TicketsScreen = () => {
  const [tickets, setTickets] = useState([
    {
      id: 1,
      date: "Jul 3th 2022, 19:00 2 hours",
      status: "Pending",
      location: "Kyiv, Soborna, 6",
      type: "VIP",
      count: "1/1",
      servicePrice: "12",
      ticketPrice: "56",
    },
    {
      id: 2,
      date: "Jul 3th 2022, 19:00 2 hours",
      status: "Booked",
      location: "Kyiv, Soborna, 6",
      type: "VIP",
      count: "1/1",
      servicePrice: "12",
      ticketPrice: "56",
    },
    {
      id: 3,
      date: "Jul 3th 2022, 19:00 2 hours",
      status: "Purchased",
      location: "Kyiv, Soborna, 6",
      type: "VIP",
      count: "1/1",
      servicePrice: "12",
      ticketPrice: "56",
    },
    {
      id: 4,
      date: "Jul 3th 2022, 19:00 2 hours",
      status: "Canceled",
      location: "Kyiv, Soborna, 6",
      type: "VIP",
      count: "1/1",
      servicePrice: "12",
      ticketPrice: "56",
    },
  ]);

  useEffect(() => {
    (async () => {
      const { data, message, ok } = await useQuery(ticketQuery.getMyTickets());

      if (!ok) {
        Toast.show({
          type: "error",
          text1: message,
        });
      }

      setTickets(data);
    })();
  }, []);

  return (
    <SafeAreaView>
      <Wrapper
        style={{ marginTop: 0, paddingVertical: 28, paddingBottom: 120 }}
      >
        <View style={{ marginTop: 12, marginBottom: 15 }}>
          <AppText weight={700} size={24}>
            Tickets
          </AppText>
        </View>
        <FlatList
          renderItem={({ item }) => <TicketCard item={item} />}
          keyExtractor={(item) => item.id}
          data={tickets}
        />
      </Wrapper>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  spaceBetween: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flexEnd: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  flexCenter: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
  },
  alignCenter: {
    alignItems: "center",
  },
  ticketTextBottom: {
    marginBottom: 4,
  },
  ticketTextRight: {
    marginRight: 4,
  },
});
export default TicketsScreen;
