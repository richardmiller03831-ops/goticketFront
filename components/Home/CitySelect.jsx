import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { SvgXml } from 'react-native-svg';
import AppText from '../AppText';
import { HeaderNavigate } from '../Profile/HeaderNavigate';
import arrowBackIcon from '@Assets/arrowBackIcon.svg';
import { useNavigation } from '@react-navigation/native';
import { AppIconInput } from '../AppIconInput';
import * as Location from 'expo-location';

import { Wrapper } from '@Components/Wrapper';

import searchIcon from '@Assets/searchIcon.svg';
import { Divider } from '@react-native-material/core';
import { Button } from '@Components/UI';
import makeQuery from '@/helpers/makeQuery';
import { event } from '@/server';
import Toast from 'react-native-toast-message';
import { actions } from '@/actions';
import locationService from '@/services/locationService';

const RenderItem = ({ item }) => {
  const navigation = useNavigation();

  const handleSelectCity = () => {
    actions.setSelectedAddress(item);
    navigation.goBack();
  };

  return (
    <Pressable onPress={handleSelectCity}>
      <View style={{ marginBottom: 20, paddingHorizontal: 26 }}>
        <View>
          <AppText weight={500} style={{ fontSize: 24 }}>
            {item.city}
          </AppText>
        </View>
        <View>
          <AppText style={{ color: '#828282' }}>
            {item.city}, {item.country}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
};
export const CitySelect = () => {
  const [searchText, setSearchText] = useState('');
  const navigation = useNavigation();
  const [popularLocations, setPopularLocations] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    const { data, message, ok } = await makeQuery(event.getPopularLocations());

    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });
    }

    const fullData = await Promise.all(
      data.map(async (item) => {
        return await locationService.getAddressByCity(item);
      })
    );

    setPopularLocations(fullData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Toast.show({
          type: 'error',
          text1: 'Permission to access location was denied',
        });
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const currentAddress = await locationService.getAddressByLocation({
        lon: location.coords.longitude,
        lat: location.coords.latitude,
      });
      actions.setSelectedAddress(currentAddress);
      navigation.goBack();
    } catch (error) {
      console.log('ERROR', error);
    }
  };

  return (
    <>
      <HeaderNavigate style={styles.headerNavigate}>
        <Pressable onPress={() => navigation.navigate('TabNavigation')}>
          <SvgXml xml={arrowBackIcon} />
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate('CitySelect')}
          style={[
            styles.centeredItem,
            {
              marginLeft: 'auto',
              marginRight: 'auto',
            },
          ]}
        >
          <AppText>City</AppText>
        </Pressable>
      </HeaderNavigate>
      <Wrapper style={{ marginTop: 90 }}>
        <AppIconInput
          icon={searchIcon}
          onChangeText={setSearchText}
          value={searchText}
          placeholder='Find events in...'
          style={{ marginBottom: 20 }}
        />

        <Button
          variant='text'
          onPress={getLocation}
          styleText={{ fontWeight: '400' }}
        >
          Use current location
        </Button>

        <Divider style={{ marginBottom: 28 }} />

        <AppText weight={500} style={{ marginBottom: 20 }}>
          Popular locations
        </AppText>
      </Wrapper>
      <FlatList
        data={popularLocations}
        renderItem={({ item }) => <RenderItem item={item} />}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchData} />
        }
        style={{ opacity: loading ? 0.5 : 1 }}
        keyExtractor={(item) => item?.city}
      />
    </>
  );
};

const styles = StyleSheet.create({
  centeredItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerNavigate: {
    width: '100%',
    height: 70,
    alignItems: 'flex-end',
    paddingHorizontal: 25,
    position: 'absolute',
    zIndex: 2,
    backgroundColor: 'white',
    marginBottom: 22,
  },

  checkBoxWrapper: {
    width: '23.3%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    marginRight: 30,
  },
  checkBoxContainer: {
    width: '23.3%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    marginRight: 30,
  },
  placeText: {
    color: '#BDBDBD',
    fontSize: 14,
  },

  textInfo: {
    marginTop: 3,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 17,
    color: '#5B5B5B',
  },
});
