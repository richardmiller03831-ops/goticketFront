import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export const NextButton = ({
  children = 'Continue',
  onPress,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity style={[styles.continueButton, style]} onPress={onPress}>
      <Text style={[styles.buttonText, styles.continueText, textStyle]}>
        {' '}
        {children}{' '}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  continueText: { color: '#FFFFFF' },
  buttonText: { textTransform: 'uppercase' },
  continueButton: {
    backgroundColor: '#000000',
    marginBottom: 11,
    alignItems: 'center',
    paddingVertical: 20,
  },
});
