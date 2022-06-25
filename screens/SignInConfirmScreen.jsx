import { useEffect, useRef, useState } from "react";
import SignInWrapper from "../components/SignInWrapper";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AuthSkipButton from "../components/AuthSkipButton";

import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { useNavigation } from "@react-navigation/native";

const CELL_COUNT = 4;

const SignInConfirmScreen = () => {
  const [code, setCode] = useState("");
  const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue: setCode,
  });
  const [reverseTimeout, setReverseTimeout] = useState(59);

  useEffect(() => {
    if (reverseTimeout === 0) return;

    const t = setTimeout(() => {
      setReverseTimeout((prev) => --prev);
    }, 1000);

    return () => {
      clearTimeout(t);
    };
  }, [reverseTimeout]);

  const navigation = useNavigation();

  return (
    <SignInWrapper
      title="Enter Code"
      text="Check your SMS messages. We’ve sent you code at +44 20 7234 3456"
    >
      <View style={{ display: "flex", height: "100%" }}>
        <View style={{ alignItems: "center", marginBottom: 32 }}>
          <View style={{ width: 220 }}>
            <CodeField
              ref={ref}
              {...props}
              value={code}
              onChangeText={setCode}
              cellCount={CELL_COUNT}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({ index, symbol, isFocused }) => (
                <Text
                  key={index}
                  style={[styles.cell, isFocused && styles.focusCell]}
                  onLayout={getCellOnLayoutHandler(index)}
                >
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              )}
            />
          </View>
        </View>
        <Text style={styles.centeredText}>Don’t you receive any code?</Text>
        <Text style={styles.centeredText}>
          Send again in 00:{reverseTimeout}
        </Text>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => {
              navigation.navigate("SignInProfile");
            }}
          >
            <Text style={[styles.buttonText, styles.continueText]}>
              Continue
            </Text>
          </TouchableOpacity>
          <AuthSkipButton />
        </View>
      </View>
    </SignInWrapper>
  );
};

const styles = StyleSheet.create({
  centeredText: { textAlign: "center" },
  buttonsContainer: { flex: 1, marginTop: "auto" },
  continueText: { color: "#FFFFFF" },
  buttonText: { textTransform: "uppercase" },
  continueButton: {
    backgroundColor: "#000000",
    marginBottom: 11,
    alignItems: "center",
    paddingVertical: 20,
  },
  cell: {
    width: 40,
    height: 40,
    lineHeight: 38,
    fontSize: 24,
    borderWidth: 2,
    borderColor: "#00000030",
    textAlign: "center",
  },
  focusCell: {
    borderColor: "#000",
  },
});

export default SignInConfirmScreen;
