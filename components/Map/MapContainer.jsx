import React from 'react';
import { View } from 'react-native-web';
import GoogleInput from './GoogleInput';
import GoogleMap from './GoogleMap';

const MapContainer = ({ placeholder }) => {
 return (
   <View>
    <GoogleInput placeholder={placeholder}/>
    <GoogleMap/>
    </View>
 );
};
export default MapContainer;