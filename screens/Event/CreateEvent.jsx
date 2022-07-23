import { AppInput } from '@/components/NewAppInput';
import AppText from '@/components/AppText';
import { Wrapper } from '@/components/Wrapper';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import React from 'react';
import plusIcon from '@/assets/plusIcon.svg';
import orangeLocationIcon from '@/assets/orangeLocationIcon.svg';
import { SwitchButton } from '@Components/NewSwitchButton';

import { BlackButton } from '@/components/AppButtons/Black';
import CheckBox from 'react-native-check-box';
import { HeaderNavigate } from '@/components/Profile/HeaderNavigate';
import { AppIconInput } from '@/components/NewAppIconInput';
import { SvgXml } from 'react-native-svg';

const AddButton = ({ text }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <SvgXml xml={plusIcon} style={{ marginRight: 10 }} />
    <AppText
      size={14}
      weight={500}
      style={{ color: '#FF9100', textTransform: 'uppercase' }}
    >
      {text}
    </AppText>
  </View>
);

const ContentWithSwitchButton = ({ title, text }) => (
  <View>
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <AppText weight={500} size={16}>
        {title}
      </AppText>
      <SwitchButton style={{ padding: 0, margin: 0 }} />
    </View>
    <View style={{ maxWidth: '70%' }}>
      <AppText weight={400} size={14}>
        {text}
      </AppText>
    </View>
  </View>
);

const Line = ({ style }) => (
  <View
    style={[{ backgroundColor: '#DCDCDC', height: 1, width: '100%' }, style]}
  />
);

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

  // const [selectedBankAccount, setSelectedBankAccount] = useState({
  //   label: '131231232',
  //   value: '131231232',
  // });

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

  const requiredOptions = useMemo(() => [
    {
      id: 1,
      value: 'Age',
      active: false,
    },
    {
      id: 2,
      value: 'Phone',
      active: false,
    },
    {
      id: 3,
      value: 'Sex',
      active: false,
    },
    {
      id: 4,
      value: 'ID-code',
      active: false,
    },
    {
      id: 5,
      value: 'Instagram',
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
        <Wrapper style={{ marginTop: 0, paddingBottom: 100 }}>
          <View style={{ marginBottom: 32 }}>
            <AppText weight={500} size={20} style={{ marginBottom: 18 }}>
              General info
            </AppText>
            <AppInput label='Name*' onChangeText={setName} value={name} />
            <View
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}
            >
              <AppInput
                styleInput={{ marginVertical: 8 }}
                label='Start*'
                onChangeText={setStartDate}
                value={startDate}
                styleWrap={{ width: '50%' }}
              />
              <AppInput
                styleInput={{ marginVertical: 8 }}
                label='End*'
                onChangeText={setEndDate}
                value={endDate}
                styleWrap={{ width: '50%' }}
              />
            </View>
            <AppIconInput
              placeholder='Address'
              onChangeText={setAddress}
              value={address}
              iconPosition='right'
              icon={orangeLocationIcon}
            />
            <AppInput
              styleInput={{
                marginVertical: 8,
                height: 150,
                paddingVertical: 24,
              }}
              textAlignVertical='top'
              label='Description'
              onChangeText={setDescription}
              value={description}
            />
            <AppInput label='Min age' onChangeText={setMinAge} value={minAge} />
          </View>
          <Line style={{ marginBottom: 32 }} />
          <View style={{ marginBottom: 26 }}>
            <AppText size={20} weight={600} style={{ marginBottom: 18 }}>
              Bank account
            </AppText>
            <AddButton text='add bank account' />
          </View>
          <Line style={{ marginBottom: 24 }} />
          <View style={{ marginBottom: 26 }}>
            <AppText weight={600} size={20} style={{ marginBottom: 18 }}>
              Type of event
            </AppText>

            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
              }}
            >
              {typeOfEvent.map((item) => (
                <View key={item.id} style={styles.checkBoxContainer}>
                  <CheckBox
                    checkBoxColor='#FFDBAA'
                    checkedCheckBoxColor='#FF9100'
                    onClick={() => alert(item.value)}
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
          <Line style={{ marginBottom: 24 }} />
          <View style={{ marginBottom: 26 }}>
            <AppText size={20} weight={600} style={{ marginBottom: 4 }}>
              Photos and videos
            </AppText>
            <AppText
              size={12}
              weight={400}
              style={{ color: '#999999', marginBottom: 18 }}
            >
              You can add only 3 photos or videos
            </AppText>

            <AddButton text='add photos' />
          </View>
          <Line style={{ marginBottom: 24 }} />
          <View>
            <AppText weight={600} size={20} style={{ marginBottom: 16 }}>
              Tickets
            </AppText>
            <AppInput
              styleInput={{ marginVertical: 8 }}
              label='Type of tickets'
              onChangeText={setTypeOfTickets}
              value={typeOfTickets}
            />
            <AppInput
              styleInput={{ marginVertical: 8 }}
              label='Name of type'
              onChangeText={setNameOfType}
              value={nameOfType}
            />
          </View>
          <View style={{ marginBottom: 25 }}>
            <AppInput
              styleInput={{ marginVertical: 8 }}
              label='Price Early Bird'
              onChangeText={setEarlyPrice}
              value={earlyPrice}
            />
            <AppInput
              styleInput={{ marginVertical: 8 }}
              label='Regular price'
              onChangeText={setRegularPrice}
              value={regularPrice}
            />
            <AppInput
              styleInput={{ marginVertical: 8 }}
              label='Price Last Chance'
              onChangeText={setLastPrice}
              value={lastPrice}
            />
            <AppInput
              styleInput={{ marginVertical: 8 }}
              label='Quantity of tickets'
              onChangeText={setTicketsQuantity}
              value={ticketsQuantity}
            />
          </View>
          <Line style={{ marginBottom: 24 }} />
          <View style={{ marginBottom: 26 }}>
            <AppText weight={600} size={20} style={{ marginBottom: 4 }}>
              Selecting options
            </AppText>
            <AppText
              weight={500}
              size={12}
              style={{ color: '#999999', marginBottom: 18 }}
            >
              To require user input at the purchase stage
            </AppText>
            <View>
              {requiredOptions.map((item) => (
                <View key={item.id} style={styles.checkBoxContainer}>
                  <CheckBox
                    checkBoxColor='#FFDBAA'
                    checkedCheckBoxColor='#FF9100'
                    onClick={() => alert(item.value)}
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
          <Line />
          <View style={{ marginBottom: 16 }}>
            <ContentWithSwitchButton
              title='Private event'
              text='The event can only be viewed directly via the link'
            />
          </View>
          <Line />
          <View style={{ marginBottom: 16 }}>
            <ContentWithSwitchButton
              title='Confirmation '
              text='You will be able to manually confirm ticket purchase requests'
            />
          </View>
          <Line style={{ marginBottom: 24 }} />
          <View style={{ marginBottom: 42 }}>
            <AppText weight={500} size={20}>
              Access to the event
            </AppText>
            <AppText
              weight={400}
              size={12}
              style={{ color: '#999999', marginBottom: 14 }}
            >
              add other users to control event
            </AppText>
            <AddButton text='edit access' />
          </View>
          <BlackButton>Create event</BlackButton>
        </Wrapper>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  checkBoxContainer: {
    width: '24%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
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
