import { StyleSheet, TextInput } from "react-native";
import { Text, View } from "react-native";

const SignInWrapper = ({ title, text, children }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.topText}>{text}</Text>
      {children}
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
});

export default SignInWrapper;
