import { useRef, useState } from "react";
import SignInWrapper from "../components/SignInWrapper";
import PhoneInput from "react-native-phone-input";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const SignIn = () => {
  const [number, changeNumber] = useState("");
  const ref = useRef();

  return (
    <SignInWrapper
      title="Sign In"
      text="Enter your phone number to verify your account"
    >
      // check height
      <View style={{ display: "flex", height: "auto" }}>
        <PhoneInput
          style={styles.phoneInput}
          onChangeText={changeNumber}
          value={number}
          ref={ref}
          keyboardType="numeric"
        />
        <Text style={styles.agreementText}>
          By signing in you agree to the Selector
        </Text>
        <Text style={styles.agreementText}>Terms of Use & Privacy Policy</Text>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.continueButton}>
            <Text style={[styles.buttonText, styles.continueText]}>
              Continue
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipButton}>
            <Text style={[styles.buttonText, styles.skipText]}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SignInWrapper>
  );
};

const styles = StyleSheet.create({
  phoneInput: {
    marginBottom: "27px",
    marginHorizontal: "auto",
  },
  agreementText: { textAlign: "center" },
  buttonsContainer: { flex: 1, marginTop: "auto" },
  buttonText: { textTransform: "uppercase" },
  continueText: { color: "#FFFFFF" },
  skipText: { color: "#000000" },
  continueButton: {
    color: "#FFFFFF",
    backgroundColor: "#000000",
    marginBottom: "11px",
    alignItems: "center",
    paddingVertical: "20px",
  },
  skipButton: {
    color: "#4F4F4F",
    backgroundColor: "#C4C4C4",
    paddingVertical: "20px",
    alignItems: "center",
  },
});

export default SignIn;
