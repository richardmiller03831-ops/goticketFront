import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from '@Components/AppText';
import { SvgXml } from 'react-native-svg';

const InfoContainer = ({ image, title, body, imageType = 'img' }) => {
  const isImg = imageType === 'img';

  return (
    <View style={styles.container}>
      <View>
        {isImg ? <Image source={image} /> : <></>}
        {!isImg ? <SvgXml xml={image} /> : <></>}
      </View>
      <View>
        <AppText style={styles.text} size={20} weight={600}>{title}</AppText>
        <AppText style={styles.text}>{body}</AppText>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 'auto',
    justifyContent: 'center',
    height: '100%'
  },
  text: {
    textAlign: 'center'
  }
});

export default InfoContainer;