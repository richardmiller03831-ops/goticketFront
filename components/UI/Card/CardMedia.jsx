import React from 'react';
import { View } from 'react-native';
import { ContentSlider } from '@Components/Home/ContentSlider';
import { staticFile } from '@/server';


export const imagesToSliderData = (images) => {
  return images.map((image, index) => ({
    id: index,
    img: staticFile.getStatic(image)
  }));
};

const CardMedia = ({ images, style, dotStyle, disable = false }) => {
  return (
    <View style={[{ opacity: disable ? 0.5 : 1 }, style]}>
      <View>
        <ContentSlider dotStyle={dotStyle} images={imagesToSliderData(images)} />
      </View>
    </View>
  );
};

export default CardMedia;