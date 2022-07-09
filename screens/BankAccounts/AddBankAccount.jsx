import React from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import AppInput from "@Components/AppInput";
import { NextButton } from "@Components/NextButton";
import { HeaderNavigate } from "@Components/Profile/HeaderNavigate";
import AppText from "@Components/AppText";
import { useNavigation } from "@react-navigation/native";
import { Wrapper } from "@Components/Wrapper";

const AddBankAccount = () => {
  const navigation = useNavigation();

  const onSave = () => {
    alert("save");
  };

  return (
    <SafeAreaView>
      <ScrollView decelerationRate={3}>
        <Wrapper>
          <View style={{ marginBottom: 32 }}>
            <HeaderNavigate
              style={{
                backgroundColor: "inherit",
                height: 20,
                marginBottom: 21,
              }}
              arrowBack
              onBack={() => navigation.navigate("Profile")}
            />
            <AppText
              style={{
                color: "#000000",
                fontSize: 24,
                lineHeight: 28,
                fontWeight: "700",
              }}
            >
              Add bank account
            </AppText>
          </View>
          <View style={{ marginBottom: 45 }}>
            <AppInput
              label="Name*"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
            <AppInput
              label="Surname*"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
            <AppInput
              label="Bank number"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
            <AppInput
              label="Bank account number"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />

            <AppInput
              label="Type"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />

            <AppInput
              label="ID code"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
          </View>

          <NextButton onPress={onSave}>Save</NextButton>
        </Wrapper>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  styleName: {
    textTransform: "uppercase",
    fontSize: 14,
    color: "#4F4F4F",
  },

  styleInput: {
    height: 56,
    fontSize: 16,
    color: "#5B5B5B",
    alignItems: "center",
    borderColor: "#eaeaea",
  },

  styleLabel: {
    marginVertical: 30,
  },
});

export default AddBankAccount;
