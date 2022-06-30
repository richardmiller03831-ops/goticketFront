import { useState } from "react";
import AuthWrapper from "../components/AuthWrapper";
import { ScrollView, StyleSheet, View } from "react-native";
import AppInput from "../components/AppInput";
import AppPicker from "../components/AppPicker";

const SignUpProfileScreen = ({ handleSignUp }) => {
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

  const signUp = () => {
    handleSignUp(name, surname, email, birtday, idCode, instagram, selectedSex);
  };

  return (
    <ScrollView>
      <AuthWrapper
        title="Personal Info"
        text="Please provide the information to finish you profile creation"
        onContinueClick={signUp}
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
        </View>
      </AuthWrapper>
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

export default SignUpProfileScreen;
