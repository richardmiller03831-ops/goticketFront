import React from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Avatar } from "../../components/Profile/Avatar";
import userIMG from "../../assets/User.png";
import AppInput from "../../components/AppInput";
import { NextButton } from "../../components/NextButton";

const ProfileEdit = () => {
  const onUpdatePhoto = () => {
    alert("onUpdatePhoto");
  };

  const onSave = () => {
    alert("onSave");
  };

  return (
    <SafeAreaView>
      <ScrollView decelerationRate={3}>
        <View style={styles.container}>
          <View>
            <Pressable onPress={onUpdatePhoto}>
              <Avatar
                name="update photo"
                img={userIMG}
                styleName={styles.styleName}
              />
            </Pressable>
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
              label="Email*"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
            <AppInput
              label="Birthday*"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />

            <AppInput
              label="Sex"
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

            <AppInput
              label="Instagtam"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
          </View>

          <NextButton onPress={onSave}>Save</NextButton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 106,
    paddingHorizontal: 40,
  },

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

export default ProfileEdit;
