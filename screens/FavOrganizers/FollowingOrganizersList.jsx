import React, { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import userIMG from "@Assets/User.png";
import AppText from "@Components/AppText";
import rightArrow from "@Assets/rightArrow.png";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import { Wrapper } from "@Components/Wrapper";

const CardOrganizers = (props) => {
  const { name = "", img, city, events, soon } = props;

  const onClick = () => {
    alert("onPress");
  };
  return (
    <Pressable style={styles.cardOrganizers} onPress={onClick}>
      <View style={styles.wrapper}>
        <View style={styles.imageWrap}>
          <Image style={styles.image} source={img ? img : userIMG} />
        </View>
        <View style={[styles.wrapper, styles.wrapContent]}>
          <View>
            <AppText style={styles.name}>{name}</AppText>
            <AppText style={styles.textInfo}>{city}</AppText>
          </View>
          <View>
            <AppText
              style={[
                styles.textInfo,
                { fontWeight: "600", textAlign: "right" },
              ]}
            >
              Events: {events}
            </AppText>
            <AppText
              style={[
                styles.textInfo,
                { fontWeight: "600", textAlign: "right" },
              ]}
            >
              Soon: {soon}
            </AppText>
          </View>
        </View>
        <View style={{ marginLeft: 17 }}>
          <Image style={{ width: 8, height: 10 }} source={rightArrow} />
        </View>
      </View>
    </Pressable>
  );
};

export const FollowingOrganizersList = () => {
  const navigation = useNavigation();
  const [cardOrganizers, setCardOrganizers] = useState([
    {
      id: 1,
      name: "Emilia Clarke",
      city: "Kharkiv",
      events: "690",
      soon: "98",
      img: userIMG,
    },
    {
      id: 2,
      name: "Emilia Clarke",
      city: "Kharkiv",
      events: "690",
      soon: "98",
      img: userIMG,
    },
    {
      id: 3,
      name: "Emilia Clarke",
      city: "Kharkiv",
      events: "690",
      soon: "98",
      img: userIMG,
    },
  ]);

  return (
    <Wrapper>
      <View style={{ marginBottom: 20 }}>
        <HeaderNavigate
          style={{ backgroundColor: "inherit", height: 20, marginBottom: 21 }}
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
          Following organizers
        </AppText>
      </View>

      {cardOrganizers.map((item) => (
        <CardOrganizers
          key={item.id}
          img={item.img}
          name={item.name}
          city={item.city}
          events={item.events}
          soon={item.soon}
        />
      ))}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  cardOrganizers: {
    borderWidth: 1,
    borderColor: "#BDBDBD",
    borderRadius: 13,
    padding: 14,
    marginTop: 10,
  },

  wrapContent: {
    width: "70%",
    justifyContent: "space-between",
  },

  wrapper: {
    flexDirection: "row",
    alignItems: "center",
  },

  imageWrap: {
    width: 48,
    height: 48,
    marginRight: 18,
  },

  image: {
    width: "auto",
    height: "100%",
  },

  name: {
    fontWeight: "600",
    fontSize: 15,
    lineHeight: 19,
    color: "#5B5B5B",
  },

  textInfo: {
    color: "#5B5B5B",
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 19,
  },
});
