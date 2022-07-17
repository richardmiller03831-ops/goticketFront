import React, { useEffect, useState } from 'react';
import AuthWrapper from '@Components/AuthWrapper';
import { ScrollView, StyleSheet } from 'react-native';
import AppInput from '@Components/AppInput';
import AppPicker from '@Components/AppPicker';

const SignUpProfileScreen = ({ handleSignUp }) => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [birthday, setBirthday] = useState('');
  const [idCode, setIdCode] = useState('');
  const [instagram, setInstagram] = useState('');
  const [selectedSex, setSelectedSex] = useState('selectSex');

  useEffect(() => {
    return () => {
      setName('');
      setSurname('');
      setEmail('');
      setBirthday('');
      setIdCode('');
      setInstagram('');
      setSelectedSex('selectSex');
    };
  }, []);

  const sexItems = [
    { label: 'Select sex', value: 'selectSex' },
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
  ];

  const signUp = () => {
    handleSignUp(
      name,
      surname,
      email,
      birthday,
      idCode,
      instagram,
      selectedSex
    );
  };

  return (
    <ScrollView>
      <AuthWrapper
        title='Personal Info'
        text='Please provide the information to finish you profile creation'
        onContinueClick={signUp}
        buttonsAlign={'flex-start'}
      >
        <AppInput label='Name*' onChangeText={setName} value={name} />
        <AppInput label='Surname*' onChangeText={setSurname} value={surname} />
        <AppInput
          label='Email'
          inputProps={{ keyboardType: 'email-address' }}
          onChangeText={setEmail}
          value={email}
        />
        <AppInput
          label='Birthday'
          inputProps={{ keyboardType: 'numeric' }}
          onChangeText={setBirthday}
          value={birthday}
        />
        <AppInput
          label='ID code'
          inputProps={{ keyboardType: 'numeric' }}
          onChangeText={setIdCode}
          value={idCode}
        />
        <AppInput
          label='Instagram'
          onChangeText={setInstagram}
          value={instagram}
        />
        <AppPicker
          items={sexItems}
          selectedValue={selectedSex}
          onValueChange={setSelectedSex}
          style={styles.appPicker}
        />
      </AuthWrapper>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  appPicker: {
    marginBottom: 40,
  },
});

export default SignUpProfileScreen;
