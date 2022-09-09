import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '@Components/AppText';
import { Button } from '@Components/UI';
import { useNavigation } from '@react-navigation/native';
import { SvgXml } from 'react-native-svg';
import exportIcon from '@Assets/export.svg';

const BuyTicket = ({ ...props }) => {
  const navigation = useNavigation();

  return (
    <View>
      <View style={styles.ticketList}>
        {props.tickets.map((ticket) => (
          <View style={styles.ticket}>
            <View>
              <AppText style={styles.bold}>{ticket.name}</AppText>
              <AppText style={styles.textLight}>Tikcets: {ticket.currentCount}/{ticket.totalCount}</AppText>
            </View>
            <View>
              <View style={styles.inlineText}>
                <AppText style={styles.bold}>$ {ticket.currentPrice}</AppText>
                <AppText style={styles.default}>
                  {' '}
                  + ${ticket.serviceCharge} Fee
                </AppText>
              </View>
            </View>
          </View>
        ))}
        <View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
            <Button styleContainer={{ width: '70%' }} onPress={() => navigation.navigate('BuyTickets', { event: {...props} })}>Buy tickets</Button>
            <Button styleContainer={{ width: '25%' }} color={'white'} ><SvgXml xml={exportIcon}/></Button>
          </View>
          {/*<Button>Go to tickets</Button>*/}
        </View>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  inlineText: {
    flexDirection: 'row'
  },
  ticketList: {
    shadowOffset: { width: -2, height: -2 },
    shadowColor: 'black',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
    backgroundColor: '#FFF',
    paddingHorizontal: 15,
    marginVertical: 15,
    borderRadius: 15
  },
  ticket: {
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  bold: {
    lineHeight: 22,
    fontWeight: 'bold'
  },
  default: {
    lineHeight: 22
  },
  textLight: {
    color: '#999999',
    marginVertical: 3
  }
});

export default BuyTicket;