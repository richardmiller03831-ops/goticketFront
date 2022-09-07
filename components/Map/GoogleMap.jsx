import React from 'react';
import MapView from 'react-native-maps';
import { View } from 'react-native-web';

const GoogleMap = ({ }) => {
    return (
      <View>
        <MapView
          region={{
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.015,
            longitudeDelta: 0.0121,
          }}
        />
      </View>
    );
   };
   export default GoogleMap;