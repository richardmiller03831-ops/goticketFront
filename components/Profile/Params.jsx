import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import rightArrow from "@Assets/rightArrow.png";

export const Params = ({
  text,
  contentWithRights = null,
  isArrow = false,
  onPress,
}) => {
  return (
    <View style={styles.container}>
      <Pressable style={styles.paramsButton} onPress={onPress}>
        <Text style={styles.paramsText}>{text}</Text>
        {isArrow ? (
          <Image style={{ width: 8, height: 10 }} source={rightArrow} />
        ) : null}
        {contentWithRights ? (
          typeof contentWithRights === "string" ? (
            <Text style={styles.contentWithRights}>{contentWithRights}</Text>
          ) : (
            contentWithRights
          )
        ) : null}
      </Pressable>
    </View>
  );
};

export const ParamsSkeleton = ({ contentWithRights, isArrow }) => {
  return (
    <View style={styles.container}>
      <Pressable style={styles.paramsButton}>
        <Text
          style={{ backgroundColor: "#BDBDBD", width: "20%", height: "100%" }}
        />
        {isArrow && (
          <View style={{ width: 24, height: 12, backgroundColor: "#BDBDBD" }} />
        )}
        {contentWithRights && (
          <View style={{ width: 40, height: 12, backgroundColor: "#5B5B5B" }} />
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    fontFamily: "Roboto",
    fontStyle: "normal",
  },
  paramsButton: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#E4E4E4",
    alignItems: "center",
  },
  paramsText: {
    fontFamily: "Roboto",
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 24,
    letterSpacing: 0.2,
    color: "#828282",
  },
  contentWithRights: {
    fontWeight: "500",
    fontSize: 14,
    lineHeight: 16,
    color: "#5B5B5B",
  },
});
