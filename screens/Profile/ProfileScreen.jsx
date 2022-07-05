import React, { useEffect } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

import LogOut from "../../components/Profile/LogOut";
import ParamsContainer from "../../containers/ParamsContainer";
import { user } from "../../server";
import { Avatar } from "../../components/Profile/Avatar";
import { HeaderNavigate } from "../../components/Profile/HeaderNavigate";

import userIMG from "../../assets/User.png";
import { useNavigation } from "@react-navigation/native";

const ProfileScreen = () => {
  const navigation = useNavigation();
  useEffect(() => {
    (async () => {
      const res = await user.getUserProfile();
      console.log("USER", res);
    })();
  }, []);

  return (
    <SafeAreaView>
      <ScrollView decelerationRate={3}>
        <HeaderNavigate
          style={{ paddingHorizontal: 25 }}
          notifications
          onNotifications={() => navigation.navigate("NotificationsScene")}
        />
        <View style={styles.container}>
          <View style={styles.containerHeading}>
            <Avatar name="John Ivanov" img={userIMG} />
            <View style={styles.infoWrap}>
              <View style={styles.infoContent}>
                <Text style={styles.infoCount}>45</Text>
                <Text style={styles.infoName}>Events</Text>
              </View>
              <View
                style={[
                  styles.infoContent,
                  {
                    borderLeftWidth: 1,
                    borderRightWidth: 1,
                    borderColor: "#C4C4C4",
                  },
                ]}
              >
                <Text style={styles.infoCount}>214</Text>
                <Text style={styles.infoName}>Tickets</Text>
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoCount}>85</Text>
                <Text style={styles.infoName}>Following</Text>
              </View>
            </View>
          </View>
          <ParamsContainer />
          <LogOut />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingLeft: 25,
    paddingRight: 25,
    marginTop: -44,
  },
  containerHeading: {
    display: "flex",
    alignItems: "center",
  },

  infoWrap: {
    flexDirection: "row",
    marginTop: 21,
    width: "100%",
  },
  infoContent: {
    width: "33.3%",
  },
  infoName: {
    textAlign: "center",
    color: "#C4C4C4",
    fontWeight: "500",
    fontSize: 12,
    lineHeight: 19,
  },
  infoCount: {
    fontWeight: "500",
    textAlign: "center",
    fontSize: 16,
    lineHeight: 19,
    color: "#5B5B5B",
  },
});

export default ProfileScreen;
