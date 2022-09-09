import React from 'react';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { View , ScrollView , StyleSheet , Text } from 'react-native';
import orangeLocationIcon from '@/assets/orangeLocationIcon.svg';
import { MapView  } from 'react-native-maps';

const GoogleInput = ({ placeholder }) => {
  return (
    <View style={[{ backgroundColor: '#fff' }, styles.inputWrapper]}>

    <ScrollView
      horizontal={true}
      listViewDisplayed={false}
      onPress={true}
    >
        <GooglePlacesAutocomplete
          placeholder={placeholder}
          onPress={(data, details = null) => {
            // 'details' is provided when fetchDetails = true
            console.log(data, details);
          }}
          onFail={error => console.error(error)}
          renderRightButton={() => <Text>Custom text after the input</Text>}	
          query={{
            key: 'AIzaSyCbw9T7uDUx3awxEmTA-fQNJzwP3W18SaM',
            language: 'en',
          }}
        />
    </ScrollView>
          </View>

  );
};

export default GoogleInput;



const styles = StyleSheet.create({
  inputWrapper: {
    paddingHorizontal: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: '#DCDCDC',
  },
  searchIcon: {
    padding: 10,
  },
  input: {
    flex: 1,
    padding: 10,
    paddingBottom: 8,
  },
});
