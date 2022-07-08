import React from "react";
import { StyleSheet, Text, View } from "react-native";

const NoInternetConnection = () => {
  return (
    <View style={styles.box}>
      <Text>NOT CONNECTED</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    backgroundColor: "#D8D8D8",
    padding: 10,
  },
});

export default NoInternetConnection;
