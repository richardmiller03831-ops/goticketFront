import React from 'react';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import orangeLocationIcon from '@/assets/orangeLocationIcon.svg';
import { MapView } from 'react-native-maps';
import { SvgXml } from 'react-native-svg';


const InputIcon = ({ icon }) => (
  <View style={styles.searchIcon}>{!!icon && <SvgXml xml={icon} />}</View>
);

const GoogleInput = ({ placeholder }) => {
  return (
    <View style={[{ backgroundColor: '#fff' }, styles.inputWrapper]}>
      <ScrollView
        horizontal={true}
        listViewDisplayed={false}
        keyboardShouldPersistTaps={'handled'}
        keepResultsAfterBlur={true}
      >
        <GooglePlacesAutocomplete
          placeholder={placeholder}
          textInputProps={{
            onBlur: () => {
              console.warn('Blur');
            },
          }}
          onPress= {(data, details = null) => {
            const { lat, lng } = details.geometry.location;
            console.log(lat);
             }}
          // listViewDisplayed={true}
          fetchDetails={true}
          query={{
            key: 'AIzaSyCbw9T7uDUx3awxEmTA-fQNJzwP3W18SaM',
            language: 'en',
          }}
        />
      </ScrollView>
      <InputIcon icon={orangeLocationIcon} />
    </View>
  );
};

export default GoogleInput;

const styles = StyleSheet.create({
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: '#DCDCDC',
    position: 'relative',
  },
  inputContainer: {
    width: '80%',
  },
  searchIcon: {
    padding: 10,
    display: 'flex',
    left: '92%',
    top: 0,
    position: 'absolute',
  },
  input: {
    flex: 1,
    paddingTop: 12,
    paddingRight: 10,
    paddingBottom: 10,
    paddingLeft: 0,
  },
});
