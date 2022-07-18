import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import close from '@Assets/close.svg';
import { SvgXml } from 'react-native-svg';
import { ContentSlider } from '@Components/Home/ContentSlider';

const CardItem = (props) => {
  const {
    name = '',
    date = '',
    location = '',
    price = '',
    images = [],
    values = {
      name: 0,
      value: '',
    },
    deleteButton = false,
    editComponents = false,
    onDelete,
    children,
  } = props;
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    if (images.length) {
      setSlides(images);
    }
  }, [images]);

  return (
    <View style={styles.container}>
      <View style={styles.containerImg}>
        <ContentSlider images={slides} />
      </View>
      <View style={styles.info}>
        <View
          style={{ width: deleteButton || !!editComponents ? '85%' : '100%' }}
        >
          <AppText style={styles.boldText}>{name}</AppText>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
            }}
          >
            <View>
              <AppText style={styles.textInfo}>{date}</AppText>
              <AppText style={styles.textInfo}>{location}</AppText>
              {!!values.name && (
                <AppText style={[styles.textInfo, { fontSize: 13 }]}>
                  {values.name}: {values.value}
                </AppText>
              )}
            </View>

            {!!price && <AppText style={styles.boldText}>{price}</AppText>}
          </View>
          {children}
        </View>
        {deleteButton && (
          <Pressable
            style={{ height: 20, marginLeft: 'auto' }}
            onPress={onDelete}
          >
            <SvgXml xml={close} />
          </Pressable>
        )}
        {!!editComponents && editComponents}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 10,
    justifyContent: 'space-between',
  },
  containerImg: {
    width: '45%',
    height: 102,
    marginRight: 13,
  },

  info: {
    width: '55%',
    paddingRight: '5%',
    flexDirection: 'row',
  },

  boldText: {
    color: '#4F4F4F',
    fontWeight: '500',
    fontSize: 16.5,
    lineHeight: 19,
  },

  textInfo: {
    marginTop: 3,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 17,
    color: '#5B5B5B',
  },
});

export default CardItem;
