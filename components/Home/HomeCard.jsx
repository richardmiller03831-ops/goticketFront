import React from "react";
import { useNavigation } from "@react-navigation/native";
import like from "@Assets/like.png";
import { Image, StyleSheet, Text, View } from "react-native";
import AppText from "@Components/AppText";
import { NextButton } from "@Components/NextButton";
import { Like } from "@Components/Like";
import crash from "@Assets/crashIMG.png";
import { ContentSlider } from "./ContentSlider";

export const HomeCard = (props) => {
  const {
    name = "",
    date = "",
    location = "",
    tickets = "",
    price = "",
    textInfo = "",
    img = crash,
    event,
  } = props;

  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.containerImg}>
        <View>
          <Like />
          <ContentSlider
            images={[
              {
                id: 1,
                img: crash,
                link: "",
              },
              {
                id: 2,
                img: crash,
                link: "",
              },
              {
                id: 3,
                img: crash,
                link: "",
              },
            ]}
          />
        </View>
      </View>
      <View style={styles.info}>
        <AppText style={styles.boldText}>{name}</AppText>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <View>
            <AppText style={styles.textInfo}>{date}</AppText>
            <AppText style={styles.textInfo}>{location}</AppText>
          </View>
          <View>
            <AppText
              style={[styles.boldText, { fontSize: 16, marginLeft: "auto" }]}
            >
              {price}
            </AppText>
            <AppText style={styles.textInfo}>Tickets: {tickets}</AppText>
          </View>
        </View>
        <AppText
          style={[
            styles.textInfo,
            { fontSize: 14, color: "#BDBDBD", marginTop: 9 },
          ]}
        >
          {textInfo}
        </AppText>
        <NextButton
          style={{ marginTop: 16 }}
          onPress={() => navigation.navigate("BuyTickets", { event })}
        >
          Buy ticket
        </NextButton>
      </View>
    </View>
  );
};

export const HomeCardSkeleton = () => {
  return (
    <View style={styles.container}>
      <View style={styles.containerImg}>
        <View
          style={{ height: "100%", width: "100%", backgroundColor: "#BDBDBD" }}
        />
      </View>
      <View style={[styles.info]}>
        <Text
          style={{ backgroundColor: "#5B5B5B", marginBottom: 4, width: "60%" }}
        />
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <View>
            <Text style={styles.textInfoSkeleton} />
            <Text style={[styles.textInfoSkeleton]} />
          </View>
          <View>
            <Text
              style={[
                {
                  marginLeft: "auto",
                },
                styles.textInfoSkeleton,
                { width: 40 },
              ]}
            />
            <Text style={[styles.textInfoSkeleton, { width: 90 }]} />
          </View>
        </View>
        <Text
          style={[
            styles.textInfo,
            {
              fontSize: 14,
              color: "#BDBDBD",
              marginTop: 9,
              width: "90%",
              backgroundColor: "#5B5B5B",
            },
          ]}
        />
        <View
          style={{
            backgroundColor: "#BDBDBD",
            height: 50,
            width: "100%",
            marginTop: 16,
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    justifyContent: "space-between",
  },

  containerImg: {
    width: "100%",
    maxHeight: 190,
  },

  info: {
    width: "auto",
    padding: "5%",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#D8D8D8",
  },

  boldText: {
    color: "#4F4F4F",
    fontWeight: "500",
    fontSize: 20,
    lineHeight: 19,
  },

  textInfo: {
    marginTop: 3,
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 17,
    color: "#5B5B5B",
  },
  textInfoSkeleton: { backgroundColor: "#BDBDBD", width: 70, marginBottom: 4 },
});
