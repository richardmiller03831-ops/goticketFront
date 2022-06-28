import { useState } from "react";
import SignInWrapper from "../components/SignInWrapper";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AuthSkipButton from "../components/AuthSkipButton";
import { useNavigation } from "@react-navigation/native";
import { Picker } from "@react-native-picker/picker";
import AppInput from "../components/AppInput";
import AppPicker from "../components/AppPicker";

const SignIn = () => {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [birtday, setBirthday] = useState("");
  const [idCode, setIdCode] = useState("");
  const [instagram, setInstagram] = useState("");
  const [selectedSex, setSelectedSex] = useState("selectSex");

  const sexItems = [
    { label: "Select sex", value: "selectSex" },
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
  ];

  const navigation = useNavigation();

  return (
    <ScrollView>
      <SignInWrapper
        title="Personal Info"
        text="Please provide the information to finish you profile creation"
      >
        <View style={{ display: "flex", height: "100%" }}>
          <AppInput label="Name*" onChangeText={setName} value={name} />
          <AppInput
            label="Surname*"
            onChangeText={setSurname}
            value={surname}
          />
          <AppInput label="Email" onChangeText={setEmail} value={email} />
          <AppInput
            label="Birthday"
            onChangeText={setBirthday}
            value={birtday}
          />
          <AppInput label="ID code" onChangeText={setIdCode} value={idCode} />
          <AppInput
            label="Instagram"
            onChangeText={setInstagram}
            value={instagram}
          />
          <AppPicker
            items={sexItems}
            selectedValue={selectedSex}
            onValueChange={setSelectedSex}
          />
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.continueButton}
              onPress={() => {
                navigation.navigate("Home");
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
    </ScrollView>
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
