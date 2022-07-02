import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import userIMG from "../../assets/User.png";
import notificationsIMG from "../../assets/notifications.svg";
import rightArrow from "../../assets/rightArrow.svg";
import LogOut from "../../components/Profile/LogOut";
import Params from "../../components/Profile/Params";
import ParamsContainer from "../../containers/ParamsContainer";

const ProfileScreen = () => {
  return (
    <View>
      <View style={styles.topNavigate}>
        <Pressable style={{ height: "19px" }} onPress={() => alert("ssss")}>
          <Image
            style={{ width: "14px", height: "100%" }}
            source={notificationsIMG}
          />
        </Pressable>
      </View>
      <View style={styles.container}>
        <View style={styles.containerHeading}>
          <View style={styles.imageWrap}>
            <Image style={styles.image} source={userIMG} />
          </View>
          <Text style={styles.name}>John Ivanov</Text>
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingLeft: "25px",
    paddingRight: "25px",
    marginTop: "-44px",
  },
  containerHeading: {
    display: "flex",
    alignItems: "center",
  },
  topNavigate: {
    alignItems: "flex-end",
    justifyContent: "center",
    backgroundColor: "rgba(49, 52, 63, 0.05)",
    height: "190px",
    paddingHorizontal: "27px",
  },
  imageWrap: {
    width: "84.55px",
    height: "84.55px",
    marginBottom: "10px",
  },
  image: {
    width: "auto",
    height: "100%",
    backgroundColor: "#C4C4C4",
  },
  name: {
    width: "max-content",
    fontFamily: "Roboto",
    fontStyle: "normal",
    fontWeight: 700,
    fontSize: "28px",
    lineHeight: "33px",
    color: "#5B5B5B",
  },

  infoWrap: {
    flexDirection: "row",
    marginTop: "21px",
    width: "100%",
  },
  infoContent: {
    width: "33.3%",
  },
  infoName: {
    textAlign: "center",
    color: "#C4C4C4",
    fontWeight: 500,
    fontSize: "12px",
    lineHeight: "19px",
  },
  infoCount: {
    fontWeight: 500,
    textAlign: "center",
    fontSize: "16px",
    lineHeight: "19px",
    color: "#5B5B5B",
  },
});

export default ProfileScreen;
