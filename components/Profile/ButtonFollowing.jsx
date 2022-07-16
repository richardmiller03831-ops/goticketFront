import React from 'react';
import AppText from '../AppText';
import { Pressable, StyleSheet } from 'react-native';

export const ButtonFollowing = ({ onPress }) => {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <AppText style={styles.buttonText}>Follow</AppText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    marginTop: 15,
  },

  buttonText: {
    textTransform: 'uppercase',
    letterSpacing: 0.18,
    fontWeight: '600',
    lineHeight: 17,
    color: '#4F4F4F',
  },
});
