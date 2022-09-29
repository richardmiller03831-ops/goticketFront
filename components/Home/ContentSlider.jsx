import React from 'react';
import { View, Image, Dimensions, Pressable, Linking } from 'react-native';
import Swiper from 'react-native-swiper';
const { width } = Dimensions.get('window');
import YoutubePlayer from "react-native-youtube-iframe";
import crash from '@Assets/crashIMG.png';

const styles = {
  container: {
    height: '100%',
    width: '100%',
  },

  slide: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },

  slide1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  slide2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#97CAE5',
  },

  slide3: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#92BBD9',
  },

  text: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },

  image: {
    width,
    flex: 1,
  },
};

const sizePlayer = {
  "small": {
    height: 90,
    width: 160},
  'medium': {
    height: 210,
    width: 370
  },
  'large': {
    height: 300,
    width: 540
  }
}

export const ContentSlider = ({ images = [], dotStyle, size = 'medium' }) => {
  const renderImages = images?.length
    ? images
    : [
        {
          id: 1,
          img: null,
        },
      ];

  console.log(renderImages);

  return (
    <View style={styles.container}>
      <Swiper
        height={'100%'}
        autoplay
        activeDot={
          <View
            style={{
              backgroundColor: '#4F4F4F',
              width: 5,
              height: 5,
              borderRadius: 50,
              marginLeft: 5,
              marginBottom: 10,
              ...dotStyle
            }}
          />
        }
        dot={
          <View
            style={{
              backgroundColor: '#C4C4C4',
              width: 5,
              height: 5,
              borderRadius: 50,
              marginLeft: 5,
              marginBottom: 10,
              ...dotStyle
            }}
          />
        }
      >
        {renderImages.map((image, index) => (
          <Pressable
            key={index}
            style={styles.slide1}
            onPress={() => {
              if (!image?.link) {
                return;
              }
              Linking.openURL(image.link || 'https://www.google.com/');
            }}
          >
            {!image.img ?  (
              <Image style={{ height: '100%', width: '100%' }} source={crash} />
            ) : (
                image.img.includes('youtube') ? (
                  <YoutubePlayer
                    {...sizePlayer[size]}
                    videoId={image.img.split('?v=')[1]}
                    play
                    volume={0}
                    initialPlayerParams={{
                      controls: false
                    }}
                  />
                ) : (
                <Image
                  source={{ uri: image.img }}
                  style={{ height: '100%', width: '100%' }}
                />)
            )}
          </Pressable>
        ))}
      </Swiper>
    </View>
  );
};
