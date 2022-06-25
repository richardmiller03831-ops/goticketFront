import React, { useState } from "react";
import { StyleSheet, Platform } from "react-native";
import { Picker } from "@react-native-picker/picker";

const AppPicker = ({ items, selectedValue, onValueChange }) => {
  return (
    <Picker
      style={[styles.formControl]}
      selectedValue={selectedValue}
      onValueChange={onValueChange}
    >
      {items.map(({ label, value }, index) => (
        <Picker.Item key={index} label={label} value={value} />
      ))}
    </Picker>
  );
};

const styles = StyleSheet.create({
  formControl: {
    width: "100%",
    marginVertical: 10,
  },
});

export default AppPicker;
