import React from 'react';
import { Pressable } from 'react-native';
import AppText from '@Components/AppText';
import stylization from '@Helpers/stylization';

const ButtonLink = ({ onPress, children, style, styleText }) => {
 return (
  <Pressable style={style} onPress={onPress}>
   <AppText style={[styles.linkText, styleText]}>{children}</AppText>
  </Pressable>
 );
};

const styles = stylization((theme) => ({
  linkText: {
    color: theme.colors.primary,
    fontWeight: '800',
    textTransform: 'uppercase'
  }
}))

export default ButtonLink;