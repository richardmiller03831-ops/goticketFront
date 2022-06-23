import { useRef, useState } from "react";
import SignInWrapper from "../components/SignInWrapper";
import PhoneInput from "react-native-phone-input";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const SignIn = () => {
  const [number, changeNumber] = useState("");
  const ref = useRef();

  return (
    <SignInWrapper
      title="Sign In"
      text="Enter your phone number to verify your account"
    >
      <PhoneInput
        style={styles.phoneInput}
        onChangeText={changeNumber}
        value={number}
        ref={ref}
        keyboardType="numeric"
      />
      <Text style={styles.agreementText}>
        By signing in you agree to the Selector Terms of Use & Privacy Policy
      </Text>
      <TouchableOpacity
        title="Continue"
        style={[styles.button, styles.continueButton]}
      >
        <Text>Continue</Text>
      </TouchableOpacity>
      <TouchableOpacity title="Skip" style={[styles.button, styles.skipButton]}>
        <Text>Skip</Text>
      </TouchableOpacity>
    </SignInWrapper>
  );
};

const styles = StyleSheet.create({
  phoneInput: {
    marginBottom: "27px",
    marginHorizontal: "auto",
  },
  agreementText: { textAlign: "center" },
  button: { textTransform: "uppercase" },
  continueButton: {
    color: "#FFFFFF",
    backgroundColor: "#000000",
    marginBottom: "11px",
  },
  skipButton: { color: "#4F4F4F", backgroundColor: "#C4C4C4" },
});

export default SignIn;
