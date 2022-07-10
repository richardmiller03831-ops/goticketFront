import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { Avatar } from "@Components/Profile/Avatar";
import userIMG from "@Assets/User.png";
import AppInput from "@Components/AppInput";
import { NextButton } from "@Components/NextButton";
import useQuery from "@Hooks/useQuery";
import { profile } from "@Server";

const ProfileEdit = () => {
  const [values, setValues] = useState({
    name: "",
    surname: "",
    email: "",
    birthday: "",
    sex: "",
    idCode: "",
    instagram: "",
  });

  const onUpdatePhoto = () => {
    alert("onUpdatePhoto");
  };

  const onSave = async () => {
    const { idCode: IDcode, ...params } = values;

    const { data, ok, message } = await useQuery(
      profile.updateProfile({ IDcode, ...params })
    );
    console.log("data", data);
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
              value={values.name}
              onChangeText={(text) =>
                setValues((prevValue) => ({ ...prevValue, name: text }))
              }
              label="Name*"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
            <AppInput
              value={values.surname}
              onChangeText={(text) =>
                setValues((prevValue) => ({ ...prevValue, surname: text }))
              }
              label="Surname*"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
            <AppInput
              value={values.email}
              onChangeText={(text) =>
                setValues((prevValue) => ({ ...prevValue, email: text }))
              }
              label="Email*"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />
            <AppInput
              value={values.birthday}
              onChangeText={(text) =>
                setValues((prevValue) => ({ ...prevValue, birthday: text }))
              }
              label="Birthday*"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />

            <AppInput
              value={values.sex}
              onChangeText={(text) =>
                setValues((prevValue) => ({ ...prevValue, sex: text }))
              }
              label="Sex"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />

            <AppInput
              value={values.idCode}
              onChangeText={(text) =>
                setValues((prevValue) => ({ ...prevValue, idCode: text }))
              }
              label="ID code"
              textAlignVertical="center"
              styleInput={styles.styleInput}
              styleLabel={styles.styleLabel}
            />

            <AppInput
              value={values.instagram}
              onChangeText={(text) =>
                setValues((prevValue) => ({ ...prevValue, instagram: text }))
              }
              label="Instagram"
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
