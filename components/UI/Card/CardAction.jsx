import React from 'react';
import { Pressable, View } from 'react-native';
import stylization from '@Helpers/stylization';
import { Like } from '@Components/Like';
import { SvgXml } from 'react-native-svg';
import editIcon from '@Assets/edit.svg';

const CardAction = ({ onLike, onEdit, actions: { like = false, edit = false } = {}, liked }) => {
 return (
  <View style={styles.actions}>
    {like ? <Like isActive={liked} onPress={onLike} /> : null}
    {edit ? (
      <Pressable
        onPress={onEdit}
        style={[
          {
            position: 'absolute',
            zIndex: 3,
            paddingTop: 22,
            right: 16,
          }
        ]}
      >
        <SvgXml xml={editIcon} />
      </Pressable>
    ) : null}
  </View>
 );
};

const styles = stylization({
  actions: {
    position: 'absolute',
    top: 0,
    right: 0
  }
})

export default CardAction;