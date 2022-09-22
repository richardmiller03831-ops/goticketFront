import React from 'react';
import {View} from "react-native";

const CardInfo = ({ children, disable }) => {
 return (
  <View style={{ opacity: disable ? 0.5 : 1 }}>
    {children}
  </View>
 );
};

export default CardInfo;