import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const AuthSkipButton = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.skipButton}
      onPress={() => navigation.navigate('TabNavigation')}
    >
      <Text style={[styles.buttonText, styles.skipText]}>Skip</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonText: { textTransform: 'uppercase' },
  skipText: { color: '#000000' },
  skipButton: {
    backgroundColor: '#C4C4C4',
    paddingVertical: 20,
    alignItems: 'center',
  },
});

export default AuthSkipButton;
