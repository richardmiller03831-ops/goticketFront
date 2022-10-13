import { AppInput } from '@/components/NewAppInput';
import AppText from '@/components/AppText';
import { Wrapper } from '@/components/Wrapper';
import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View , Text ,  TextInput, Button, Alert  } from 'react-native';
import React from 'react';
import plusIcon from '@/assets/plusIcon.svg';
import orangeLocationIcon from '@/assets/orangeLocationIcon.svg';
import { SwitchButton } from '@Components/NewSwitchButton';
import redCircleCloseIcon from '@/assets/svg/redCircleCloseIcon.svg';
import * as DocumentPicker from 'expo-document-picker';
import toast from 'react-native-toast-message';
import GoogleInput from '@Components/Map/GoogleInput';
import CheckBox from 'react-native-check-box';
import { HeaderNavigate } from '@/components/Profile/HeaderNavigate';
import { AppIconInput } from '@/components/NewAppIconInput';
import { SvgXml } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { NextButton } from '@/components/NextButton';
import useQuery from '@/hooks/useQuery';
import { event } from '@/server';
import AccessToEvent from './AccessToEvent';
import DatePicker from 'react-native-date-picker';
import { EventValidationSchema } from '@Components/Validation';

const AddButton = ({ text, onPress, style }) => (
  <Pressable
    onPress={onPress}
    style={[{ flexDirection: 'row', alignItems: 'center' }, style]}
  >
    <SvgXml xml={plusIcon} style={{ marginRight: 10 }} />
    <AppText
      size={14}
      weight={500}
      style={{ color: '#FF9100', textTransform: 'uppercase' }}
    >
      {text}
    </AppText>
  </Pressable>
);

const EventInput = ({
  multiline,
  numberOfLines,
  styleInput,
  label,
  onChangeText,
  value,
  inputProps,
  textAlignVertical,
  onEndEditing,
  onFocus,
}) => (
  <AppInput
    multiline={multiline}
    inputProps={inputProps}
    onEndEditing={onEndEditing}
    numberOfLines={numberOfLines}
    onFocus={onFocus}
    styleInput={[{ marginBottom: 8 }, styleInput]}
    label={label}
    textAlignVertical={textAlignVertical}
    onChangeText={onChangeText}
    value={value}
  />
);

const TicketsSubtitle = ({ children }) => (
  <View style={{ marginBottom: 10, marginLeft: 14 }}>
    <AppText size={14}>{children}</AppText>
  </View>
);

const ContentWithSwitchButton = ({ title, text, active, setActive }) => (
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
      <SwitchButton
        style={{ padding: 0, margin: 0 }}
        active={active}
        setActive={setActive}
      />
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
  const [validationString, setValidationString] = useState(
    {
      name: 'Name is required',
      startDate: 'Start date is required',
      endDate: 'End date is required',
      bank: 'Bank account is required',
      address: 'Address is required',
      typeEvent: 'Type of event is required',
      typeTickets: 'Type of tickets is required',
      typeName: 'Type of name is required',
      regularPrice: 'Regular price is required',
      regularCount: 'Regular count is required',
    }
);
  const [validationClick, setValidationClick] = useState(
    {
      name: false,
      startDate: false,
      endDate: false,
      bank: false,
      address: false,
      typeEvent: false,
      typeTickets: false,
      typeName: false,
      regularPrice: false,
      regularCount: false,
    }
  );
  const [validationCheck, setValidationCheck] = useState(
    {
      bank: false,
      typeEvent: false,
    }
  );
  const [startDateOpen, setStartDateOpen] = useState(false);
  const [endDateOpen, setEndDateOpen] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [startDateString, setStartDateString] = useState('');
  const [endDateString, setEndDateString] = useState('');
  const [address, setAddress] = useState({
    lat: '',
    lon: '',
  });
  const [description, setDescription] = useState('');
  const [minAge, setMinAge] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [bankAccounts, setBankAccounts] = useState([]);
  const [canBeBooked , setCanBeBooked] = useState(true);
  const [ticketTypes, setTicketTypes] = useState([
    {
      id: 1,
      type: '',
      name: '',
      earlyPrice: '',
      earlyQuantity: '',
      regularPrice: '',
      regularQuantity: '',
      lastPrice: '',
      lastQuantity: '',
    },
  ]);
  const [showAccessToEvent, setShowAccessToEvent] = useState(false);
  const [filesToUpload, setFilesToUpload] = useState([]);

  useEffect(() => {
    if (minAge) {
      setRequiredOptionsCheckBoxes((prev) =>
        prev.map((element) =>
          element.value === 'Age' ? { ...element, active: true } : element
        )
      );
    } else {
      setRequiredOptionsCheckBoxes((prev) =>
        prev.map((element) =>
          element.value === 'Age' ? { ...element, active: false } : element
        )
      );
    }
  }, [minAge]);

  const addTicketType = () => {
    setTicketTypes((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        type: '',
        name: '',
        earlyPrice: '',
        earlyQuantity: '',
        regularPrice: '',
        regularQuantity: '',
        lastPrice: '',
        lastQuantity: '',
      },
    ]);
  };
  const clickValid = (filed) => {
    setValidationClick((prev) => ({ ...prev, [filed]: true }));
  };
  const setLocation = (lat , lon) => {
     setAddress({lat:lat , lon:lon});
  };

  const checkValid = (filed , bool) => {
    setValidationCheck((prev) => ({ ...prev, [filed]: bool }));
  };


  const chooseDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: ['image/*', 'video/*'],
      copyToCacheDirectory: true,
    });

    if (result.size > 1000000000000000000000000) {
      return toast.show({ type: 'error', text1: 'Very big size of file' });
    }

    if (result.type === 'success') {
      const { name, size, uri, mimeType } = result;
      const fileToUpload = {
        id: filesToUpload.length + 1 + Date.now(),
        name,
        size,
        uri,
        type: mimeType,
      };
      setFilesToUpload((prev) => [...prev, fileToUpload]);
    }
  };

  const removeDocument = (id) => {
    setFilesToUpload((prev) => prev.filter((file) => file.id !== id));
  };

  const changeTicketType = (id, inputName, value) => {
    console.log(id);
    setTicketTypes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [inputName]: value } : item
      )
    );
  };

  const addBankAccountInput = () => {
    setBankAccounts((prev) => [...prev, { id: prev.length + 1, value: '' }]);
  };

  const onBankAccountInputChange = (id, value) =>
    setBankAccounts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, value } : item))
    );

  const create = () => {
    const eventType = getActiveTypes();
    const requiredOptions = getActiveRequiredOptions();
    var bankBoolean = false;
    var typeBoolean = false;
    checkValid('typeEvent' , false);
    setValidationClick(prevState => {Object.keys(prevState).forEach(key => prevState[key] = true);  return prevState});
    requiredOptions.minRequiredAge = minAge;
    typeCheckBoxes.forEach(element =>{
      if(element.active == true){
        typeBoolean = true;
        checkValid('typeEvent' , true);
      }     
    })
      
    if(bankAccounts[0] != undefined){
      if(bankAccounts[0].value.length > 0 ){
        bankBoolean = true;
        checkValid('bank' , true);
      }
      else {
        checkValid('bank' , false);
      }
    }
    // todo change hardcode

    const location = {
      lat: 48.187019,
      lon: 23.88558,
    };
    const tickets = ticketTypes.map((ticket) => ({
      type: ticket.type,
      name: ticket.name,
      regularPrice: ticket.regularPrice,
      preOrderPrice: ticket.earlyPrice,
      lastChancePrice: ticket.lastPrice,
      preOrderCount: ticket.earlyQuantity,
      regularCount: ticket.regularQuantity,
      totalCount: ticket.regularQuantity,
      lastChanceQuantity: ticket.lastQuantity,
      canBeBooked: canBeBooked,

    }));
    const coupons = [];
    const editors = [];
    const parsedStartDate = new Date(startDate).toISOString();
    const parsedEndDate = new Date(endDate).toISOString();
   if(name.length > 0 && startDateString.length > 0 && endDateString.length > 0 
    && typeBoolean && bankBoolean
    && ticketTypes[0].type.length > 0 && ticketTypes[0].name.length > 0 
    && ticketTypes[0].regularPrice.length > 0 
    && ticketTypes[0].regularQuantity.length > 0) {
      console.log('after if:');
      console.log(validationCheck);
    const res = useQuery(
      event.create({
        name,
        fullDescription: description,
        startDate: parsedStartDate,
        endDate: parsedEndDate,
        files: filesToUpload,
        type: eventType,
        bank: bankAccounts.map((account) => account.value), // todo change that code to bankAccounts
        address,
        isPrivate,
        undefined,
        requiredOptions,
        location: address, 
        tickets,
        coupons,
        editors,
      })  
    );
   navigation.navigate('Home');
   }
   // navigation.navigate('Home')};

  };

  const [typeCheckBoxes, setTypeCheckBoxes] = useState([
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
      value: 'Art',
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

  const setActiveType = (id) => {
    setTypeCheckBoxes((prev) =>
      prev.map((element) =>
        element.id === id ? { ...element, active: !element.active } : element
      )
    );
  };

  const getActiveTypes = () =>
    typeCheckBoxes.filter((item) => item.active).map((item) => item.value);

  const [requiredOptionsCheckBoxes, setRequiredOptionsCheckBoxes] = useState([
    {
      id: 1,
      value: 'Age',
      nameForBack: 'isAgeRequired',
      active: false,
    },
    {
      id: 2,
      nameForBack: 'isCityRequired',
      value: 'City',
      active: false,
    },
    {
      id: 3,
      value: 'Sex',
      nameForBack: 'isSexRequired',
      active: false,
    },
    {
      id: 4,
      value: 'ID-code',
      nameForBack: 'isIDCodeRequired',
      active: false,
    },
    {
      id: 5,
      value: 'Instagram',
      nameForBack: 'isInstagramRequired',
      active: false,
    },
  ]);

  const setActiveRequiredOption = (id) => {
    setRequiredOptionsCheckBoxes((prev) =>
      prev.map((element) =>
        element.id === id ? { ...element, active: !element.active } : element
      )
    );
  };

  const getActiveRequiredOptions = () =>
    requiredOptionsCheckBoxes.reduce((acc, item) => {
      acc[item.nameForBack] = item.active;
      return acc;
    }, {});

  const navigation = useNavigation();

  if (showAccessToEvent)
    return <AccessToEvent closeAccess={() => setShowAccessToEvent(false)} />;

  return (
    <View>
      <HeaderNavigate
        arrowBack
        onBack={() => navigation.navigate('TabNavigation')}
        style={styles.headerNavigate}
      >
        <AppText
          style={{ marginRight: 'auto', marginLeft: 'auto' }}
          weight={700}
          size={16}
        >
          Create event
        </AppText>
      </HeaderNavigate>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
      >
        <Wrapper style={{ marginTop: 0, paddingBottom: 100 }}>
                <View style={{ marginBottom: 32 }}>
                  <AppText weight={500} size={20} style={{ marginBottom: 18 }}>
                    General info
                  </AppText>
                  <EventInput
                    name="name"
                    label='Name*'
                    onEndEditing={() => clickValid('name')}
                    onChangeText={setName}
                    value={name}
                  />
                  
                  {( name.length <= 0 && validationClick.name) &&
                  <AppText style={styles.errorText}>{validationString.name}</AppText>
                }
                  <View
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                    }}
                  >
                    <EventInput
                      styleInput={{ width: '49%' }}
                      label='Start*'
                      onEndEditing={() => clickValid('startDate')}
                      value={startDateString}
                      onFocus={() => setStartDateOpen(true)}
                      //Козырь шляпа
                    />
                    
                    <DatePicker
                      modal
                      open={startDateOpen}
                      date={startDate}
                      minimumDate={new Date(Date.now())}
                      mode='datetime'
                      is24hourSource='locale'
                      onConfirm={(dates) => {
                        setStartDateOpen(false);
                        setStartDate(dates);
                        setStartDateString(dates.toLocaleString('en-US'));
                      }}
                      onCancel={() => {
                        setStartDateOpen(false);
                      }}
                    />
                    <EventInput
                      styleInput={{ width: '49%' }}
                      label='End*'
                      onEndEditing={() => clickValid('endDate')}
                      onFocus={() => setEndDateOpen(true)}
                      value={endDateString}
                    />
                    <DatePicker
                      modal
                      open={endDateOpen}
                      date={endDate}
                      minimumDate={startDate}
                      mode='datetime'
                      is24hourSource='locale'
                      onConfirm={(dates) => {
                        setEndDateOpen(false);
                        setEndDate(dates);
                        setEndDateString(dates.toLocaleString('en-US'));
                      }}
                      onCancel={() => {
                        setEndDateOpen(false);
                      }}
                    />
                  </View>
                  <View
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                      width: '100%',
                    }}
                  >
                  {( startDateString.length <= 0 && validationClick.startDate) &&
                  <AppText style={[{width: '49%'} , styles.errorText]}>{validationString.startDate}</AppText>
                }
                 {( endDateString.length <= 0 && validationClick.endDate) &&
                  <AppText style={[{width: '49%'} , styles.errorText]}>{validationString.endDate}</AppText>
                }
                  </View>
                  <GoogleInput placeholder='Address' setLocation={setLocation} />
                  {( address.length <= 0 && validationClick.address) &&
                  <AppText style={styles.errorText}>{validationString.address}</AppText>
                   }
                  <EventInput
                    styleInput={{
                      paddingVertical: 24,
                      height: 150,
                    }}
                    textAlignVertical='top'
                    label='Description'
                    onChangeText={setDescription}
                    value={description}
                    multiline
                    numberOfLines={10}
                  />
                  <EventInput
                    styleInput={{ marginVertical: 0 }}
                    inputProps={{ keyboardType: 'numeric' }}
                    label='Min age'
                    onChangeText={setMinAge}
                    value={minAge}
                  />
                </View>
                <Line style={{ marginBottom: 32 }} />
                <View style={{ marginBottom: 26 }}>
                  <AppText size={20} weight={600} style={{ marginBottom: 18 }}>
                    Bank account
                  </AppText>
                  {bankAccounts.map((account) => (
                    <EventInput
                      key={account.id}
                      inputProps={{ keyboardType: 'numeric' }}
                      label='Bank account'
                      onChangeText={(text) =>
                        onBankAccountInputChange(account.id, text)
                      }
                      value={account.value}
                    />
                  ))}
                  <AddButton
                    onPress={addBankAccountInput}
                    text='add bank account'
                    style={{ marginTop: 10 }}
                  />
                   {( validationCheck.bank==false && validationClick.bank) &&
                  <AppText style={styles.errorText}>{validationString.bank}</AppText>
                   }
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
                    {typeCheckBoxes.map((item) => (
                      <View key={item.id} style={styles.checkBoxContainer}>
                        <CheckBox
                          uncheckedCheckBoxColor='#FFDBAA'
                          checkedCheckBoxColor='#FF9100'
                          onClick={() => setActiveType(item.id)}
                          isChecked={item.active}
                        />
                        <AppText
                          style={{
                            fontSize: 12,
                            color: '#828282',
                            marginLeft: 14,
                          }}
                        >
                          {item.value}
                        </AppText>
                      </View>
                    ))}
                    {( validationCheck.typeEvent==false && validationClick.typeEvent) &&
                  <AppText style={styles.errorText}>{validationString.typeEvent}</AppText>
                   }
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
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      marginBottom: 18,
                    }}
                  >
                    {filesToUpload.map((file) => (
                      <View
                        key={file.id}
                        style={{
                          position: 'relative',
                          marginRight: 20,
                        }}
                      >
                        <SvgXml
                          xml={redCircleCloseIcon}
                          style={{
                            position: 'absolute',
                            zIndex: 2,
                            right: -3,
                            top: -3,
                          }}
                          onPress={() => removeDocument(file.id)}
                        />
                        <Image
                          style={{ width: 80, height: 80, borderRadius: 15 }}
                          source={{ uri: file.uri }}
                        />
                      </View>
                    ))}
                  </View>
                  {filesToUpload.length < 3 && (
                    <AddButton text='add photos' onPress={chooseDocument} />
                  )}
                </View>
                <Line style={{ marginBottom: 24 }} />
                <View>
                  <AppText weight={600} size={20} style={{ marginBottom: 16 }}>
                    Tickets
                  </AppText>
                </View>
                {ticketTypes.map((type) => (
                  <View key={type.id}>
                    <View style={{ marginBottom: 25 }}>
                      <EventInput
                        label='Type of tickets'
                        onChangeText={(text) =>
                          changeTicketType(type.id, 'type', text)
                        }
                        onEndEditing={() => clickValid('typeTickets')}
                        value={type.type}
                      />
                       {( ticketTypes[0].type.length <= 0 && validationClick.typeTickets) &&
                  <AppText style={styles.errorText}>{validationString.typeTickets}</AppText>
                }
                      <EventInput
                        label='Name of type'
                        onChangeText={(text) =>
                          changeTicketType(type.id, 'name', text)
                        }
                        onEndEditing={() => clickValid('typeName')}
                        value={type.name}
                      />
                        {( ticketTypes[0].name.length <= 0 && validationClick.typeName) &&
                  <AppText style={styles.errorText}>{validationString.typeName}</AppText>
                }
                      
                    </View>
                    <View style={{ marginBottom: 25 }}>
                      <TicketsSubtitle>Early Bird</TicketsSubtitle>
                      <EventInput
                        label='Price'
                        inputProps={{ keyboardType: 'numeric' }}
                        onChangeText={(text) =>
                          changeTicketType(type.id, 'earlyPrice', text)
                        }
                        value={type.earlyPrice}
                      />

                      <EventInput
                        label='Quantity'
                        inputProps={{ keyboardType: 'numeric' }}
                        onChangeText={(text) =>
                          changeTicketType(type.id, 'earlyQuantity', text)
                        }
                        value={type.earlyQuantity}
                      />
                    </View>
                    <View style={{ marginBottom: 25 }}>
                      <TicketsSubtitle>Regular</TicketsSubtitle>
                      <EventInput
                        label='Price'
                        inputProps={{ keyboardType: 'numeric' }}
                        onChangeText={(text) =>
                          changeTicketType(type.id, 'regularPrice', text)
                        }
                        onEndEditing={() => clickValid('regularPrice')}
                        value={type.regularPrice}
                      />
                      {( ticketTypes[0].regularPrice.length <= 0 && validationClick.regularPrice) &&
                  <AppText style={styles.errorText}>{validationString.regularPrice}</AppText>
                }
                      <EventInput
                        label='Quantity'
                        inputProps={{ keyboardType: 'numeric' }}
                        onChangeText={(text) =>
                          changeTicketType(type.id, 'regularQuantity', text)
                        }
                        value={type.regularQuantity}
                        onEndEditing={() => clickValid('regularCount')}
                      />
                        {( ticketTypes[0].regularQuantity.length <= 0 && validationClick.regularCount) &&
                  <AppText style={styles.errorText}>{validationString.regularCount}</AppText>
                }
                    </View>
                    <View style={{ marginBottom: 10 }}>
                      <TicketsSubtitle>Last Chance</TicketsSubtitle>
                      <EventInput
                        label='Price'
                        inputProps={{ keyboardType: 'numeric' }}
                        onChangeText={(text) =>
                          changeTicketType(type.id, 'lastPrice', text)
                        }
                        value={type.lastPrice}
                      />
                      <EventInput
                        label='Quantity'
                        inputProps={{ keyboardType: 'numeric' }}
                        onChangeText={(text) =>
                          changeTicketType(type.id, 'lastQuantity', text)
                        }
                        value={type.lastQuantity}
                      />
                    </View>
                  </View>
                ))}
                <AddButton
                  text='add another type'
                  onPress={addTicketType}
                  style={{ marginBottom: 24 }}
                />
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
                    {requiredOptionsCheckBoxes.map((item) => (
                      <View key={item.id} style={styles.checkBoxContainer}>
                        <CheckBox
                          checkBoxColor='#FFDBAA'
                          checkedCheckBoxColor='#FF9100'
                          onClick={() => setActiveRequiredOption(item.id)}
                          isChecked={item.active}
                        />
                        <AppText
                          style={{
                            fontSize: 12,
                            color: '#828282',
                            marginLeft: 14,
                          }}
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
                    active={isPrivate}
                    setActive={setIsPrivate}
                    title='Private event'
                    text='The event can only be viewed directly via the link'
                  />
                </View>
                <Line />
                <View style={{ marginBottom: 16 }}>
                  <ContentWithSwitchButton
                    active={!canBeBooked}
                    setActive={setCanBeBooked}
                    title='Only Card Payment'
                    text='If the switch is on, users will not be able to book tickets and pay for them in cash'
                  />
                </View>
                <Line />
                <View style={{ marginBottom: 16 }}>
                  <ContentWithSwitchButton
                    title='Personalization of tickets'
                    text='if this switch is on,  the buyer will be asked the name and phone number of the visitor'
                  />
                </View>
                <Line />
                <View style={{ marginBottom: 16 }}>
                  <ContentWithSwitchButton
                    title='Confirmation'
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
                  <AddButton
                    text='edit access'
                    onPress={() => setShowAccessToEvent(true)}
                  />
                </View>
                <NextButton onPress={create}>Create event</NextButton>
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
  errorText: {
    color: 'red',
    marginBottom: 10, 
   marginLeft: 5, 
  },
});

export default CreateEvent;
