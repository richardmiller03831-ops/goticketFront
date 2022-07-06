import React, { useState } from "react";
import { Image, Pressable, SafeAreaView, StyleSheet, View } from "react-native";
import { NextButton } from "@Components/NextButton";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import closeICO from "@Assets/close.png";
import AppText from "@Components/AppText";
import { Container } from "@Components/Container";
import CheckBox from "react-native-check-box";
import { useNavigation } from "@react-navigation/native";

const Block = ({ title, children, style }) => {
  return (
    <View style={style}>
      <AppText
        style={{
          fontSize: 24,
          fontWeight: "500",
          lineHeight: 28,
          color: "#4F4F4F",
        }}
      >
        {title}
      </AppText>
      {children}
    </View>
  );
};

//Date
const DateBlock = () => {
  const [isOfTheEvent, setOfTheEvent] = useState(false);
  const [isOfAdding, setOfAdding] = useState(false);

  const ofTheEvent = () => {
    setOfTheEvent((prev) => !prev);
  };

  const ofAdding = () => {
    setOfAdding((prev) => !prev);
  };
  return (
    <View style={{ flexDirection: "row", paddingTop: 18 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginRight: 30,
        }}
      >
        <CheckBox
          checkedCheckBoxColor="#4F4F4F"
          onClick={ofTheEvent}
          isChecked={isOfTheEvent}
        />
        <AppText style={{ fontSize: 12, color: "#828282", marginLeft: 14 }}>
          of the event
        </AppText>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <CheckBox
          checkedCheckBoxColor="#4F4F4F"
          onClick={ofAdding}
          isChecked={isOfAdding}
        />
        <AppText style={{ fontSize: 12, color: "#828282", marginLeft: 14 }}>
          of adding
        </AppText>
      </View>
    </View>
  );
};

export const HomeFilters = () => {
  const navigation = useNavigation();

  const addFilters = () => {
    alert("addFilters");
  };
  return (
    <SafeAreaView>
      <HeaderNavigate style={styles.headerNavigate}>
        <Pressable
          style={{ height: 14 }}
          onPress={() => navigation.navigate("Home")}
        >
          <Image style={{ height: "100%" }} source={closeICO} />
        </Pressable>
        <AppText
          style={{
            color: "#000000",
            fontWeight: "800",
            fontSize: 14,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Filter
        </AppText>
      </HeaderNavigate>
      <Container style={{ marginTop: 100 }}>
        <Block title="Date">
          <DateBlock />
        </Block>
        <NextButton onPress={addFilters}>Buy ticket</NextButton>
      </Container>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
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
});
