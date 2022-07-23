import { AppHeader } from '@/components/AppHeader';
import AppInput from '@/components/AppInput';
import AppPicker from '@/components/AppPicker';
import AppText from '@/components/AppText';
import { Wrapper } from '@/components/Wrapper';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import React from 'react';
import tabNavigationStarOn from '@/assets/tabNavigationStarOn.svg';

import { BlackButton } from '@/components/AppButtons/Black';
import CheckBox from 'react-native-check-box';
import { HeaderNavigate } from '@/components/Profile/HeaderNavigate';
import { AppIconInput } from '@/components/AppIconInput';

const CreateEvent = () => {
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [minAge, setMinAge] = useState('');
  const [typeOfTickets, setTypeOfTickets] = useState('');
  const [nameOfType, setNameOfType] = useState('');
  const [earlyPrice, setEarlyPrice] = useState('');
  const [regularPrice, setRegularPrice] = useState('');
  const [lastPrice, setLastPrice] = useState('');
  const [ticketsQuantity, setTicketsQuantity] = useState('');

  const [selectedBankAccount, setSelectedBankAccount] = useState({
    label: '131231232',
    value: '131231232',
  });

  const typeOfEvent = useMemo(() => [
    {
      id: 1,
      value: 'Music',
      active: false,
    },
    {
      id: 2,
      value: 'Concert',
      active: false,
    },
    {
      id: 3,
      value: 'Dance',
      active: false,
    },
    {
      id: 4,
      value: 'Education',
      active: false,
    },
    {
      id: 5,
      value: 'Conference',
      active: false,
    },
    {
      id: 6,
      value: 'Workshop',
      active: false,
    },
    {
      id: 7,
      value: 'Festival',
      active: false,
    },
    {
      id: 8,
      value: 'DJ-set',
      active: false,
    },
    {
      id: 9,
      value: 'Аrt',
      active: false,
    },
    {
      id: 10,
      value: 'Theater',
      active: false,
    },
    {
      id: 11,
      value: 'Cinema',
      active: false,
    },
    {
      id: 12,
      value: 'Exhibition',
      active: false,
    },
  ]);
  const bankAccounts = useMemo(
    () => [
      { label: '131231232', value: '131231232' },
      { label: '123123123123', value: '123123123123' },
    ],
    []
  );

  return (
    <View>
      <HeaderNavigate arrowBack style={styles.headerNavigate}>
        <AppText
          style={{ marginRight: 'auto', marginLeft: 'auto' }}
          weight={700}
          size={16}
        >
          Create event
        </AppText>
      </HeaderNavigate>
      <ScrollView>
        <Wrapper style={{ marginTop: 0, paddingBottom: 86 }}>
          <View style={{ marginBottom: 52 }}>
            <AppText weight={500} size={20} style={{ marginBottom: 18 }}>
              General info
            </AppText>
            <AppInput label='Name  *' onChangeText={setName} value={name} />
            <View
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}
            >
              <AppInput
                label='Start*'
                onChangeText={setStartDate}
                value={startDate}
                styleWrap={{ width: '49%' }}
              />
              <AppInput
                label='End*'
                onChangeText={setEndDate}
                value={endDate}
                styleWrap={{ width: '49%' }}
              />
            </View>
            <AppIconInput
              placeholder='Address'
              onChangeText={setAddress}
              value={address}
              iconPosition='right'
              icon={tabNavigationStarOn}
            />
            <AppPicker
              label='Bank account'
              onValueChange={setSelectedBankAccount}
              selectedValue={selectedBankAccount}
              items={bankAccounts}
            />
            <AppInput
              label='Description'
              onChangeText={setDescription}
              value={description}
              styleInput={{ height: 150 }}
            />
            <AppInput label='Min age' onChangeText={setMinAge} value={minAge} />
          </View>
          <View style={{ marginBottom: 70 }}>
            <AppText weight={500}>Type of event</AppText>
            {typeOfEvent.map((item) => (
              <View key={item.id} style={styles.checkBoxContainer}>
                <CheckBox
                  checkedCheckBoxColor='#4F4F4F'
                  onClick={() => onlyInStock(item.id)}
                  isChecked={item.active}
                />
                <AppText
                  style={{ fontSize: 12, color: '#828282', marginLeft: 14 }}
                >
                  {item.value}
                </AppText>
              </View>
            ))}
          </View>
          <View style={{ marginBottom: 44 }}>
            <AppText style={{ marginBottom: 20 }}>Photos and videos</AppText>
          </View>
          <View>
            <AppText weight={500}>Tickets</AppText>

            <AppInput
              label='Type of tickets'
              onChangeText={setTypeOfTickets}
              value={typeOfTickets}
            />
            <AppInput
              label='Name of type'
              onChangeText={setNameOfType}
              value={nameOfType}
            />
            <AppInput
              label='Price Early Bird'
              onChangeText={setEarlyPrice}
              value={earlyPrice}
            />
            <AppInput
              label='Regular price'
              onChangeText={setRegularPrice}
              value={regularPrice}
            />
            <AppInput
              label='Price Last Chance'
              onChangeText={setLastPrice}
              value={lastPrice}
            />
            <AppInput
              label='Quantity of tickets'
              onChangeText={setTicketsQuantity}
              value={ticketsQuantity}
            />
          </View>
          <View>
            <AppText>Photos and videos</AppText>
          </View>
          <View>
            <AppText weight={500} size={16}>
              Selecting options
            </AppText>
            <AppText weight={500} size={12}>
              To require user input at the purchase stage
            </AppText>
            <View>
              {typeOfEvent.map((item) => (
                <View key={item.id} style={styles.checkBoxContainer}>
                  <CheckBox
                    checkedCheckBoxColor='#4F4F4F'
                    onClick={() => onlyInStock(item.id)}
                    isChecked={item.active}
                  />
                  <AppText
                    style={{ fontSize: 12, color: '#828282', marginLeft: 14 }}
                  >
                    {item.value}
                  </AppText>
                </View>
              ))}
            </View>
          </View>
          <View>
            <AppText weight={500} size={16}>
              Private event
            </AppText>
            <AppText weight={400} size={14}>
              the event can only be viewed directly via the link
            </AppText>
            <AppText weight={400} size={16}>
              link/event:natura 2022
            </AppText>
          </View>
          <View>
            <AppText weight={500} size={16}>
              Confirmation
            </AppText>
            <AppText weight={400} size={14}>
              You will be able to manually confirm ticket purchase requests
            </AppText>
          </View>
          <View>
            <AppText weight={500} size={16}>
              Access to the event
            </AppText>
            <AppText weight={400} size={14}>
              add other users to control event
            </AppText>
          </View>
          <View>
            <AppText weight={500} size={16}>
              Discount coupons
            </AppText>
          </View>
          <BlackButton>Create event</BlackButton>
        </Wrapper>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  checkBoxContainer: {
    width: '23.3%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    marginRight: 30,
  },
  headerNavigate: {
    width: '100%',
    height: 100,
    alignItems: 'flex-end',
    paddingHorizontal: 25,
    paddingBottom: 25,
    zIndex: 2,
    backgroundColor: 'white',
  },
});

export default CreateEvent;
