import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '@Components/AppText';
import { Params } from '@Components/Profile/Params';
import { useNavigation } from '@react-navigation/native';
import ArrowRight from '@Assets/svg/ArrowRight.svg';
import { SvgXml } from 'react-native-svg';
import { Button } from '@Components/UI';
import exportIcon from '@Assets/export.svg';
import { RNCamera } from 'react-native-camera';

const roleStyle = {
  manager: {
    container: '#E5F9FF',
    text: '#56CCF2'
  },
  owner: {
    container: '#EFFFF6',
    text: '#6FCF97'
  }
}


const ManageEvent = ({ finished, role, ...eventInfo }) => {
  const navigation = useNavigation();
  const userRole = role;

  return (
    <View style={styles.container}>
      <View style={[styles.role, { backgroundColor: roleStyle[userRole].container } ]}>
        <AppText weight={700} size={12} style={[{ color: roleStyle[userRole].text, textTransform: 'uppercase' }]} >{userRole}</AppText>
      </View>
      <View>
        <AppText style={styles.textCommon} size={16} weight={700}>
          Manage event
        </AppText>
      </View>
      <View>
        {finished && (
          <Params
            text={`Reviews: ${eventInfo.reviewsCount}`}
            contentWithRights={
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <SvgXml xml={ArrowRight} style={{ marginLeft: 10 }} />
              </View>
            }
          />
        )}
        <Params
          text={`Guests list: ${eventInfo.guestsCount || '0'}`}
          contentWithRights={
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {/*<AppText style={{ color: '#FF9100' }}>200+</AppText>*/}
              <SvgXml xml={ArrowRight} style={{ marginLeft: 10 }} />
            </View>
          }
          onPress={() =>
            navigation.navigate('GuestList', { eventId: eventInfo.id })
          }
        />
        <Params text='Statistics' onPress={() => navigation.navigate('Statistics', { event: eventInfo })} isArrow />
        <Params text='Edit event' onPress={() => navigation.navigate('EditEvent', { eventId: eventInfo.id })}/>
        {!finished && <Params text='Promocodes' isArrow />}
        {!finished && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
            <Button styleContainer={{ width: '70%' }} onPress={() => navigation.navigate('ScanScreen')}>Qr-Scaner</Button>
            <Button styleContainer={{ width: '25%' }} color={'white'} ><SvgXml xml={exportIcon}/></Button>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    shadowOffset: { width: -2, height: -2 },
    shadowColor: 'black',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
    backgroundColor : "#FFF",
    padding: 15,
    marginBottom: 20,
    borderRadius: 15,
    position: 'relative'
  },
  textCommon: {
    color: '#5B5B5B',
  },
  role: {
    position: 'absolute',
    top: 0,
    right: 0,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderTopRightRadius: 15
  }
});

export default ManageEvent;
