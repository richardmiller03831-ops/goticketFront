import React from 'react';
import { Pressable, View } from 'react-native';
import stylization from '@Helpers/stylization';

const Card = ({ children, style, disable = false, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <View style={[styles.card, disable && styles.cardDisable, style]}>
        {React.Children.map(children, child => {
          console.log(child.displayName);
          return React.cloneElement(child, {
            disable: disable
          });
        })}
      </View>
    </Pressable>
  );
};

const styles = stylization((theme) => ({
  card: {
    ...theme.shadow,
    backgroundColor: '#FFF',
    borderRadius: 15,
    overflow: 'hidden'
  },
  cardDisable: {
    backgroundColor: '#F6F6F6'
  }
}));

export default Card;