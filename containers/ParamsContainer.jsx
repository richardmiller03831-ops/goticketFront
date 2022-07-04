import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AppText from "../components/AppText";
import Params from "../components/Profile/Params";
import { SwitchButton } from "../components/SwitchButton";

const ParamsContainer = () => {
  const navigation = useNavigation();

  const onBankAccounts = () => {
    alert("Bank accounts");
    navigation.navigate("OrganizerProfile");
  };

  const onFollowingOrganizers = () => {
    navigation.navigate("FollowingOrganizersList");
  };

  const onEventHistory = () => {
    alert("Event history");
  };

  const onSelectedEvents = () => {
    alert("Selected Events");
  };

  const onPrimaryCity = () => {
    alert("Primary city");
  };

  const onEditPersonalInfo = () => {
    navigation.navigate("ProfileEdit");
  };

  const onLanguage = () => {
    alert("Language");
  };

  const onManageNotifications = () => {
    alert("Manage notifications");
  };

  const onSupport = () => {
    alert("onSupport");
  };

  const onAboutApp = () => {
    alert("onAboutApp");
  };

  return (
    <View>
      <AppText weight={700} style={styles.paramsTitle}>
        Profile
      </AppText>
      <Params text={"Bank accounts"} isArrow onPress={onBankAccounts} />
      <Params
        text={"Following organizers"}
        onPress={onFollowingOrganizers}
        contentWithRights={"45"}
      />
      <Params text={"Event history"} onPress={onEventHistory} isArrow />
      <Params
        text={"Selected Events"}
        onPress={onSelectedEvents}
        contentWithRights={"16"}
      />

      <Text style={[styles.paramsTitle, { marginTop: 19 }]}>Settings</Text>
      <Params
        text={"Primary city"}
        onPress={onPrimaryCity}
        contentWithRights={"Kharkiv"}
      />
      <Params
        text={"Edit personal info"}
        onPress={onEditPersonalInfo}
        isArrow
      />
      <Params
        text={"Language"}
        onPress={onLanguage}
        contentWithRights={"English"}
      />
      <Params
        text={"Manage notifications"}
        onPress={() => false}
        contentWithRights={<SwitchButton />}
      />
      <Text style={styles.paramsTitle}>Support</Text>
      <Params text={"Support"} onPress={onSupport} isArrow />
      <Params text={"About app"} onPress={onAboutApp} isArrow />
    </View>
  );
};

const styles = StyleSheet.create({
  paramsTitle: {
    marginTop: 35,
    fontSize: 16,
    lineHeight: 19,
    color: "#5B5B5B",
  },
});

export default ParamsContainer;
