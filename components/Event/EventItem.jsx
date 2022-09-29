import React from 'react';
import { Image, Pressable, View } from 'react-native';
import AppText from '@Components/AppText';
import { Like } from '@Components/Like';
import { SvgXml } from 'react-native-svg';
import searchCrash from '@Assets/searchCrash.svg';
import stylization from '@Helpers/stylization';
import { useNavigation, useTheme } from '@react-navigation/native';
import Card from '@Components/UI/Card/Card';
import useFavorites from '@Hooks/useFavorites';
import { ContentSlider } from '@Components/Home/ContentSlider';
import { imagesToSliderData } from '@Components/UI/Card/CardMedia';

const EventItem = ({ event }) => {
  const { colors } = useTheme();
  const locationAndTime = `${event.location.split(', ')[0]}... - ${event.date}`;
  const { getLike, toggleLike } = useFavorites(event.id);
  const navigation = useNavigation();

  return (
    <Card style={styles.container} onPress={() => navigation.navigate('EventInfo', { eventId: event.id })}>
      <View style={styles.imageContainer}>
        <ContentSlider size={"small"} images={imagesToSliderData(event.demoLinks)} />
      </View>
      <View style={styles.content}>
        <View style={styles.info}>
          <AppText size={12} weight={500}>
            {locationAndTime}
          </AppText>
          <AppText weight={700}>
            {event.name}
          </AppText>
          <Pressable onPress={() => alert('GO TO TICKETS')}><AppText weight={700} style={{
            textTransform: 'uppercase',
            color: colors.primary
          }}>buy tickets</AppText></Pressable>
        </View>
        <View>
          <Like isActive={getLike()} onPress={toggleLike} style={{ paddingTop: 5, right: 5 }} />
        </View>
      </View>
    </Card>
  );
};

const styles = stylization((theme) => ({
  container: {
    flexDirection: 'row',
    padding: 8
  },
  info: {
    justifyContent: 'space-between'
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '67%'
  },
  imageContainer: {
    width: '30%',
    height: 90,
    marginRight: 12,
    overflow: 'hidden',
    borderRadius: 15,
  }
}));

export default EventItem;