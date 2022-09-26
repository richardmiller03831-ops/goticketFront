import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

const GlobalLoader = ({ style, absolute }) => (
  <View style={[styles.container, absolute && styles.absolute, style]}>
    <ActivityIndicator color='#636366' />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
    padding: 10,
  },
  absolute: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{
      translate: [-15, -15]
    }]
  }
});

export default GlobalLoader;
