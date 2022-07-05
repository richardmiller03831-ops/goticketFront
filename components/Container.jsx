import React from "react";
import { StyleSheet, View } from "react-native";

export const Container = ({ children }) => {
  return <View style={styles.container}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
    paddingHorizontal: "5%",
  },
});
