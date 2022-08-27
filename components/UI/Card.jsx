import React from 'react';
import {View} from "react-native";
import stylization from '@Helpers/stylization';

const Card = ({ children, style }) => {
 return (
  <View style={[styles.card, style]}>
    {children}
  </View>
 );
};

const styles = stylization((theme) => ({
  card: {
    ...theme.shadow,
    backgroundColor: '#FFF',
    borderRadius: 15
  }
}))

export default Card;