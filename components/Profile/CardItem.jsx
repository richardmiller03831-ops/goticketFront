import React from 'react';
import { View } from 'react-native';
import AppText from '../AppText';
import Card from '@Components/UI/Card/Card';
import stylization from '@Helpers/stylization';
import CardMedia from '@Components/UI/Card/CardMedia';
import CardInfo from '@Components/UI/Card/CardInfo';
import ButtonLink from '@Components/UI/ButtonLink';
import CardAction from '@Components/UI/Card/CardAction';
import CardStatus from '@Components/UI/Card/CardStatus';
import { useNavigation } from '@react-navigation/native';
import useFavorites from '@Hooks/useFavorites';

const CardItem = (props) => {
  const {
    id,
    event = {},
    name = '',
    date = '',
    location = '',
    role = '',
    images = [],
    finished = false,
    ticket = {},
    requests = 0
  } = props;

  const navigation = useNavigation();
  const { toggleLike, getLike } = useFavorites(id);
  const isMy = role !== '';

  return (
    <Card style={styles.container} disable={finished}
          onPress={() => navigation.navigate('EventInfo', { eventId: id })}>
      <CardMedia size={"small"} images={images} style={styles.containerImg} dotStyle={{ marginBottom: -20 }} />
      <CardInfo style={styles.info}>
        <AppText weight={500} size={12}>{location} - {date}</AppText>
        <AppText weight={700} size={14}>{name}</AppText>
        <View>
          {isMy ? (
            <View>
              {!finished && <AppText>Tickets: </AppText>}
              <AppText>Requests: {requests}</AppText>
            </View>
          ) : (
            finished ? (
              <ButtonLink style={{ paddingVertical: 3, color: '#000' }}>View reviews</ButtonLink>
            ) : (
              <ButtonLink style={{ paddingVertical: 3 }}
                          onPress={() => navigation.navigate('BuyTickets', { event: event })}>Buy ticket</ButtonLink>
            )
          )}
        </View>
      </CardInfo>
      <CardAction liked={getLike()} onLike={toggleLike} actions={{ like: !isMy, edit: isMy }} />
      <CardStatus role={role} />
    </Card>
  );
};

const styles = stylization((theme) => ({
  container: {
    flexDirection: 'row',
    padding: 8,
    marginVertical: 4,
    marginHorizontal: 5
  },
  containerImg: {
    width: 80,
    height: 80,
    marginRight: 13,
    overflow: 'hidden',
    borderRadius: 15
  },
  info: {
    width: '80%'
  }
}));

export default CardItem;
