import React from 'react';
import { Image, Pressable } from 'react-native';
import arrowBack from '../assets/arrowBack.png';

export const HeaderBack = ({ onBack }) => {
  const onClick = () => {
    if (onBack) return onBack();
  };
  return (
    <Pressable onPress={onClick}>
      <Image source={arrowBack} />
    </Pressable>
  );
};
