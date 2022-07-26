import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import AppText from '@Components/AppText';

export const NextButton = ({
  children = 'Continue',
  onPress,
  style,
  textStyle,
}) => {
  const theme = useTheme();
  return (
    <TouchableOpacity
      style={[styles(theme).continueButton, style]}
      onPress={onPress}
    >
      <AppText
        style={[
          styles(theme).buttonText,
          styles(theme).continueText,
          textStyle,
        ]}
      >
        {children}
      </AppText>
    </TouchableOpacity>
  );
};

const styles = ({ colors }) =>
  StyleSheet.create({
    continueText: { color: '#000' },
    buttonText: { textTransform: 'uppercase', fontWeight: '800' },
    continueButton: {
      backgroundColor: colors.primary,
      borderRadius: 16,
      marginBottom: 11,
      alignItems: 'center',
      paddingVertical: 20,

      borderWidth: 1,
      borderColor: '#E57D00',
      borderBottomWidth: 2,
    },
  });
