import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

export const AppIconInput = ({
  onChangeText,
  value,
  placeholder,
  icon,
  style = {},
}) => (
  <View style={style}>
    <View style={styles.searchSection}>
      <View style={styles.searchIcon}>{!!icon && <SvgXml xml={icon} />}</View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        placeholder={placeholder}
        underlineColorAndroid='transparent'
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  searchSection: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    height: 36,
  },
  searchIcon: {
    padding: 10,
  },
  input: {
    flex: 1,
    padding: 10,
    paddingBottom: 8,
    paddingLeft: 0,
    backgroundColor: '#F5F5F5',
  },
});
