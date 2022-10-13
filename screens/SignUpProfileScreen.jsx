import React, { useEffect, useState } from 'react';
import AuthWrapper from '@Components/AuthWrapper';
import { ScrollView, StyleSheet } from 'react-native';
import AppInput from '@Components/AppInput';
import { TouchableOpacity, TextInput } from 'react-native';
import AppPicker from '@Components/AppPicker';
import DatePicker from 'react-native-date-picker';
import { useTheme } from '@react-navigation/native';

const SignUpProfileScreen = ({ handleSignUp }) => {
  const [dates, setDates] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [stringDate, setStringDate] = useState('');
  const [data, setData] = useState({
    name: '',
    surname: '',
    email: '',
    birthdate: new Date(),
    IDCode: '',
    instagram: '',
    sex: 'selectSex',
  });

  const handlerDataChange = (filed) => (value) => {
    setData((prev) => ({ ...prev, [filed]: value }));
    console.log(value);
  };

  const sexItems = [
    { label: 'Select sex', value: 'unknown' },
    { label: 'Male', value: 'men' },
    { label: 'Female', value: 'women' },
  ];

  const signUp = () => {
    console.log(data);
    handleSignUp(data);
  };
  return (
    <ScrollView>
      <AuthWrapper
        title='Personal Info'
        text='Please provide the information to finish you profile creation'
        onContinueClick={signUp}
        buttonsAlign={'flex-start'}
      >
        <AppInput
          styleInput ={styles.styleInput}
          inputProps={{placeholder: 'Name*', }}
          onChangeText={handlerDataChange('name')}
          value={data.name}
        />
        <AppInput
          styleInput ={styles.styleInput}
          inputProps={{placeholder: 'Surname*', }}
          onChangeText={handlerDataChange('surname')}
          value={data.surname}
        />
        <AppInput
          styleInput ={styles.styleInput}
          inputProps={{ keyboardType: 'email-address' , placeholder: 'Email*',}}
          onChangeText={handlerDataChange('email')}
          value={data.email}
        />
        <AppPicker
          items={sexItems}
          selectedValue={data.sex}
          onValueChange={handlerDataChange('sex')}
          style={styles.styleInput}
        />
        <AppInput
          onTouchStart={() => setOpen(true)}
          styleInput ={styles.styleInput}
          inputProps={{ keyboardType: 'numeric' , placeholder: 'Birthday', }}
          onChangeText={handlerDataChange('birthdate')}
          value={stringDate}
        />
        <DatePicker
          modal
          open={open}
          date={dates}
          mode='date'
          local='en'
          onConfirm={(dates) => {
            setOpen(false);
            setDates(dates);
            //  var string = dates.split(".").reverse().join("-");
            setData((prev) => ({ ...prev, ['birthdate']: dates }));
            setStringDate(dates.toLocaleDateString('en-US'));
          }}
          onCancel={() => {
            setOpen(false);
          }}
        />
        <AppInput
          styleInput ={styles.styleInput}
          inputProps={{ keyboardType: 'numeric', placeholder: 'ID code', }}
          onChangeText={handlerDataChange('IDCode')}
          value={data.IDCode}
          
        />
        <AppInput
          styleInput ={[styles.styleInput , styles.appPicker]}
          onChangeText={handlerDataChange('instagram')}
          value={data.instagram}
          inputProps={{placeholder: 'Instagram', }}
        />
      </AuthWrapper>
    </ScrollView>
  );
};

const styles =  StyleSheet.create({
  appPicker: {
    marginBottom: 40,
  },
  styleInput: {
    borderRadius: 13,
    elevation: 1,
    height: 56,
    margin: 0,

    fontSize: 16,
    fontWeight: '400',

    backgroundColor: '#fff',
    borderColor: '#eaeaea',
  },
});

export default SignUpProfileScreen;
