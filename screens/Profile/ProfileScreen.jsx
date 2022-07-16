import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { LogOut, LogOutSkeleton } from '@Components/Profile/LogOut';
import {
  ParamsContainer,
  ParamsContainerSkeleton,
} from '@Containers/ParamsContainer';
import { Avatar, AvatarSkeleton } from '@Components/Profile/Avatar';
import {
  HeaderNavigate,
  HeaderNavigateSkeleton,
} from '@Components/Profile/HeaderNavigate';
import userIMG from '@Assets/User.png';

const ProfileScreen = ({ user, logOut }) => {
  console.log('user', user);
  return (
    <SafeAreaView>
      <ScrollView decelerationRate={3}>
        <HeaderNavigate
          style={{ paddingHorizontal: 25 }}
          notifications
          onNotifications={() => navigation.navigate('NotificationsScene')}
        />
        <View style={styles.container}>
          <View style={styles.containerHeading}>
            <Avatar
              name={`${user.name} ${user.surname}`}
              img={user.avatar || userIMG}
            />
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
                    borderColor: '#C4C4C4',
                  },
                ]}
              >
                <Text style={styles.infoCount}>214</Text>
                <Text style={styles.infoName}>Tickets</Text>
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoCount}>0</Text>
                <Text style={styles.infoName}>Following</Text>
              </View>
            </View>
          </View>
          <ParamsContainer />
          <LogOut onPress={logOut} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export const ProfileScreenSkeleton = () => {
  return (
    <SafeAreaView>
      <ScrollView decelerationRate={3}>
        <HeaderNavigateSkeleton
          style={{ paddingHorizontal: 25 }}
          notifications
        />
        <View style={styles.container}>
          <View style={styles.containerHeading}>
            <AvatarSkeleton />
            <View style={styles.infoWrap}>
              <View style={styles.infoContent}>
                <Text style={styles.infoCountSkeleton} />
                <Text style={styles.infoNameSkeleton} />
              </View>
              <View
                style={[
                  styles.infoContent,
                  {
                    borderLeftWidth: 1,
                    borderRightWidth: 1,
                    borderColor: '#C4C4C4',
                  },
                ]}
              >
                <Text style={styles.infoCountSkeleton} />
                <Text style={styles.infoNameSkeleton} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoCountSkeleton} />
                <Text style={styles.infoNameSkeleton} />
              </View>
            </View>
          </View>
          <ParamsContainerSkeleton />
          <LogOutSkeleton />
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
    display: 'flex',
    alignItems: 'center',
  },

  infoWrap: {
    flexDirection: 'row',
    marginTop: 21,
    width: '100%',
  },
  infoContent: {
    width: '33.3%',
  },
  infoName: {
    textAlign: 'center',
    color: '#C4C4C4',
    fontWeight: '500',
    fontSize: 12,
    lineHeight: 19,
  },
  infoCount: {
    fontWeight: '500',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 19,
    color: '#5B5B5B',
  },
  infoCountSkeleton: {
    backgroundColor: '#BDBDBD',
    width: '50%',
    alignSelf: 'center',
    marginBottom: 2,
  },
  infoNameSkeleton: {
    backgroundColor: '#BDBDBD',
    width: '60%',
    alignSelf: 'center',
  },
});

export default ProfileScreen;
