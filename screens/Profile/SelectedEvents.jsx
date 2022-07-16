import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Wrapper } from '@Components/Wrapper';
import { Pressable, SafeAreaView, StyleSheet, View } from 'react-native';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import AppText from '@Components/AppText';
import CardItem from '@Components/Profile/CardItem';
import { Like } from '@Components/Like';
///
// не готовая компонента. Тут по идее должен приходить не массив
///
const SelectedEvents = () => {
  const navigation = useNavigation();
  const [cards, setCards] = useState([
    {
      id: 1,
      name: 'Rhythm Büro: Natura 2022',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
    {
      id: 2,
      name: 'Rhythm Büro: Natura 2021',
      date: 'Jul 3th 2022, 19:99',
      location: 'Kyiv, Soborna, 6',
      reviews: '100',
    },
  ]);

  return (
    <Wrapper>
      <View style={{ marginBottom: 32 }}>
        <HeaderNavigate
          style={{
            backgroundColor: 'inherit',
            height: 20,
            marginBottom: 21,
          }}
          arrowBack
          onBack={() => navigation.navigate('Profile')}
        />
        <AppText
          style={{
            color: '#000000',
            fontSize: 24,
            lineHeight: 28,
            fontWeight: '700',
          }}
        >
          Selected events
        </AppText>
      </View>

      <SafeAreaView>
        <View style={{ marginTop: 20 }}>
          {cards.map((item) => (
            <CardItem
              key={item.id}
              name={item.name}
              date={item.date}
              location={item.location}
            >
              <View style={{ marginTop: 5 }}>
                <Pressable onPress={() => alert('view reviews')}>
                  <AppText style={styles.viewReviews}>view reviews</AppText>
                </Pressable>
                <Like
                  style={{ paddingTop: 0, marginTop: -5, right: 0 }}
                  onPress={() => alert('like')}
                />
              </View>
            </CardItem>
          ))}
        </View>
      </SafeAreaView>
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  viewReviews: {
    fontWeight: '600',
    fontSize: 12.843,
    lineHeight: 17,
    letterSpacing: 0.183471,
    textTransform: 'uppercase',
    color: '#4F4F4F',
  },
});

export default SelectedEvents;
