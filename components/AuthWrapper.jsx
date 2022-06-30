import { StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { Text, View } from "react-native";

import AuthSkipButton from "./AuthSkipButton";

const AuthWrapper = ({ title, text, onContinueClick, children }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.topText}>{text}</Text>

      <View style={{ display: "flex", height: "100%" }}>
        {children}
        <View style={styles.buttonsContainer}>
          <View>
            <TouchableOpacity
              style={styles.continueButton}
              onPress={onContinueClick}
            >
              <Text style={[styles.buttonText, styles.continueText]}>
                Continue
              </Text>
            </TouchableOpacity>
            <AuthSkipButton />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 60,
  },
  title: {
    textAlign: "center",
    fontSize: 20,
    marginBottom: 16,
    fontWeight: "bold",
    color: "#5B5B5B",
  },
  topText: {
    textAlign: "center",
    color: "#5B5B5B",
    fontSize: 14,
    marginBottom: 27,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: "center",
  },
  continueText: { color: "#FFFFFF" },
  buttonText: { textTransform: "uppercase" },
  continueButton: {
    backgroundColor: "#000000",
    marginBottom: 11,
    alignItems: "center",
    paddingVertical: 20,
  },
});

export default AuthWrapper;
