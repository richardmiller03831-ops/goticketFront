import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { HeaderBack } from "../HeaderBack";
import AppText from "../AppText";
import notificationsIMG from "../../assets/notifications.png";
import shareIMG from "../../assets/share.png";

export const HeaderNavigate = ({
  arrowBack = false,
  onBack,
  subscribe = false,
  onSubscribe,
  share = false,
  onShare,
}) => {
  return (
    <View style={styles.topNavigate}>
      {arrowBack && <HeaderBack onPress={onBack} />}

      {subscribe && (
        <Pressable
          style={{ marginLeft: "auto", height: 19 }}
          onPress={onSubscribe}
        >
          <Image
            style={{ width: 14, height: "100%" }}
            source={notificationsIMG}
          />
        </Pressable>
      )}

      {share && (
        <Pressable
          style={{ marginLeft: "auto", height: 21.23 }}
          onPress={onShare}
        >
          <Image style={{ height: "100%" }} source={shareIMG} />
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  topNavigate: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(49, 52, 63, 0.05)",
    height: 150,
    paddingHorizontal: 27,
  },
});
