import React from 'react';
import { View } from 'react-native';
import AppText from '@Components/AppText';
import stylization from '@Helpers/stylization';

const roleStyle = {
  manager: {
    container: '#E5F9FF',
    text: '#56CCF2'
  },
  owner: {
    container: '#EFFFF6',
    text: '#6FCF97'
  }
};

const CardStatus = ({ role }) => {
  if (!role) {
    return null;
  }
  return (
    <View style={[{ backgroundColor: roleStyle[role].container }, styles.container]}>
      <AppText size={10} weight={700} style={{ color: roleStyle[role].text, textTransform: 'uppercase' }}>{role}</AppText>
    </View>
  );
};

const styles = stylization({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    paddingVertical: 2,
    paddingHorizontal: 5,
    borderBottomRightRadius: 5
  }
})

export default CardStatus;