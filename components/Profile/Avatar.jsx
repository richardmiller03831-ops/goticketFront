import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import AppText from "../AppText";

export const Avatar = ({ name, img, styleName, styleWrap, styleImageWrap }) => {
  return (
    <View style={[styles.container, styleWrap]}>
      <View style={[styles.imageWrap, styleImageWrap]}>
        <Image style={styles.image} source={img} />
      </View>
      <AppText style={[styles.name, { ...styleName }]}>{name}</AppText>
    </View>
  );
};

export const AvatarSkeleton = () => {
  return (
    <View style={[styles.container]}>
      <View style={styles.imageWrap}>
        <View
          style={{
            borderRadius: 50,
            width: "100%",
            height: "100%",
            backgroundColor: "#BDBDBD",
          }}
        />
      </View>
      <View style={{ display: "flex", flexDirection: "row" }}>
        <Text
          style={{
            backgroundColor: "#BDBDBD",
            width: 100,
            height: 20,
            marginRight: 8,
          }}
        />
        <Text style={{ backgroundColor: "#BDBDBD", width: 80, height: 20 }} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  imageWrap: {
    width: 84.55,
    height: 84.55,
    marginBottom: 10,
  },
  image: {
    width: "auto",
    height: "100%",
  },
  name: {
    fontFamily: "Roboto",
    fontStyle: "normal",
    fontWeight: "700",
    fontSize: 28,
    lineHeight: 33,
    color: "#5B5B5B",
  },
});
