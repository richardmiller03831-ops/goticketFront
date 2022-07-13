import React from "react";
import { Text, StyleSheet, Pressable, View } from "react-native";

export const LogOut = (props) => {
  const { onPress, title = "LOG OUT" } = props;
  return (
    <Pressable
      style={styles.button}
      onPress={() => (onPress ? onPress() : null)}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

export const LogOutSkeleton = () => {
  return (
    <View
      style={[
        styles.button,
        {
          backgroundColor: "#5B5B5B",
          width: "70%",
          marginTop: 10,
          alignSelf: "center",
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    borderRadius: 4,
    borderColor: "none",
  },
  text: {
    letterSpacing: 0.25,
    color: "#4F4F4F",
    fontStyle: "normal",
    fontWeight: "600",
    fontSize: 14,
    lineHeight: 18,
  },
});
