import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AppText from "@Components/AppText";
import { Params, ParamsSkeleton } from "@Components/Profile/Params";
import { SwitchButton } from "@Components/SwitchButton";

export const ParamsContainer = () => {
  const navigation = useNavigation();

  const onBankAccounts = () => {
    alert("Bank accounts");
    // navigation.navigate("AddBankAccount");
    navigation.navigate("OrganizerProfile");
  };

  const onFollowingOrganizers = () => {
    navigation.navigate("FollowingOrganizersList");
  };

  const onEventHistory = () => {
    navigation.navigate("EventHistory");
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
    navigation.navigate("OrganizerProfile", { defaultIndex: 1 });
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

export const ParamsContainerSkeleton = () => {
  return (
    <View>
      <Text style={[styles.paramsTitle, styles.paramsTitleSkeleton]} />
      <ParamsSkeleton isArrow />
      <ParamsSkeleton contentWithRights />
      <ParamsSkeleton isArrow />
      <ParamsSkeleton contentWithRights />
      <Text style={[styles.paramsTitle, styles.paramsTitleSkeleton]} />
      <ParamsSkeleton contentWithRights />
      <ParamsSkeleton isArrow />
      <ParamsSkeleton contentWithRights />
      <ParamsSkeleton contentWithRights />
      <Text style={[styles.paramsTitle, styles.paramsTitleSkeleton]} />
      <ParamsSkeleton isArrow />
      <ParamsSkeleton isArrow />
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
  paramsTitleSkeleton: { backgroundColor: "#5B5B5B", width: "30%" },
});
