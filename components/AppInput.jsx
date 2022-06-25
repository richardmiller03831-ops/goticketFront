import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Platform } from "react-native";

const AppInput = (props) => {
  const [focused, setFocused] = useState(false);

  return (
    <View
      style={[
        styles.formControl,
        focused ? styles.focusedInputColor : styles.inputColor,
      ]}
    >
      <Text
        style={[
          styles.label,
          styles.endLabel,
          styles.basic,
          focused ? styles.focusedInputColor : styles.inputColor,
        ]}
      >
        {props.label}
      </Text>
      <TextInput
        onFocus={() => {
          setFocused(true);
        }}
        onBlur={() => {
          setFocused(false);
        }}
        textAlignVertical="top"
        onChangeText={props.onChangeText}
        value={props.value}
        style={[
          styles.input,
          focused ? styles.focusedInputColor : styles.inputColor,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  formControl: {
    width: "100%",
    marginVertical: 10,
  },
  basic: {
    fontSize: 13,
    marginTop: -7,
    zIndex: 10,
  },
  label: {
    marginVertical: 8,
    color: "rgba(0, 0, 0, 0.3)",
    position: "absolute",
    marginTop: 13,
    bottom: 27,
    left: 10,
    backgroundColor: "white",
    paddingHorizontal: 5,
  },
  lineLabel: {
    marginVertical: 8,
    fontSize: 15,
    color: "rgb(60,60,70)",
  },
  endLabel: {
    zIndex: 10,
  },
  inputColor: {
    color: "rgba(0, 0, 0, 0.3)",
  },
  focusedInputColor: {
    color: "rgba(0, 0, 0, 0.5)",
  },
  input: {
    fontSize: 22,
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 3,
    borderWidth: 1.5,
    borderRadius: 5,
  },
});

export default AppInput;
