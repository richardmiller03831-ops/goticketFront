import { useState } from "react";
import SignInWrapper from "../components/SignInWrapper";
import PhoneInput from "react-native-phone-input";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AuthSkipButton from "../components/AuthSkipButton";
import { useNavigation } from "@react-navigation/native";

const SignIn = () => {
  const [number, setNumber] = useState("");

  const navigation = useNavigation();

  return (
    <SignInWrapper
      title="Sign In"
      text="Enter your phone number to verify your account"
    >
      <View style={{ display: "flex", height: "100%" }}>
        <PhoneInput
          style={styles.phoneInput}
          onChangeText={setNumber}
          value={number}
          keyboardType="numeric"
        />
        <Text style={styles.agreementText}>
          By signing in you agree to the Selector
        </Text>
        <Text style={styles.agreementText}>Terms of Use & Privacy Policy</Text>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => {
              navigation.navigate("SignInConfirm");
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
  phoneInput: {
    marginBottom: 27,
    marginHorizontal: "auto",
  },
  agreementText: { textAlign: "center" },
  buttonsContainer: { flex: 1, marginTop: "auto" },
  continueText: { color: "#FFFFFF" },
  buttonText: { textTransform: "uppercase" },
  continueButton: {
    backgroundColor: "#000000",
    marginBottom: 11,
    alignItems: "center",
    paddingVertical: 20,
  },
});

export default SignIn;
