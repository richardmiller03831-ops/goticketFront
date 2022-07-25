import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from '@Components/AppText';

const Selector = ({
    styleContainer,
    styleItem,
    styleButton,
    styleButtonText,
    styleActiveButton,
    styleActiveButtonText,
  selectors,
  selectValue,
  onChange,
  getLabel = (value) => value,
}) => {
  return (
    <View style={[style.selector, styleContainer]}>
      {selectors.map((selector) => {
        const isActive = selector === selectValue;
        return (
          <View key={getLabel(selector)} style={[style.item && styleItem]}>
            <TouchableOpacity
              style={[style.button, styleButton, ...(isActive ? [style.activeButton, styleActiveButton] : [])]}
              onPress={() => onChange(selector)}
            >
              <AppText
                style={[style.buttonText, ...(isActive ? [style.activeButtonText, styleActiveButtonText] : []), styleButtonText]}
                size={12}
                weight={400}
              >
                {getLabel(selector)}
              </AppText>
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
};

const style = StyleSheet.create({
  selector: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginVertical: 10,
  },
  item: {
    alignItems: 'center',
    flexDirection: 'row',
    marginRight: 10,
  },
  button: {
    borderColor: '#DDDDDD',
    borderStyle: 'solid',
    borderWidth: 1,
    borderRadius: 6,
  },
  buttonText: {
    padding: 5,
    color: '#9F9F9F',
    width: '100%',
    textAlign: 'center',
  },
  activeButton: {
    backgroundColor: '#F5F5F5',
  },
  activeButtonText: {
    color: '#5B5B5B',
  },
});

export default Selector;
