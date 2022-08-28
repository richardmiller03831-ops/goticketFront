import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import closeIcon from '@Assets/closeIcon.svg';
import AppText from '@Components/AppText';
import { HeaderNavigate } from '@Components/Profile/HeaderNavigate';
import { QRInfo, StatusColor } from '@Screens/QRScaner/QRInfo';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { NextButton } from '@Components/NextButton';

const QRScaner = () => {
  const navigation = useNavigation();
  const [hasPermission, setPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [data, setData] = useState('');

  const askForCameraPermission = () => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setPermission(status === 'granted');
    })();
  };

  useEffect(() => {
    askForCameraPermission();
  }, []);

  const handleBarCodeCamera = ({ type, data }) => {
    navigation.navigate('QRInfo', {
      address: 'ssss',
      endDate: '11.11.2022',
      paymentStatus: StatusColor.pending,
      phone: +380962833234,
      name: 'Dima',
      type: 'Vip',
      price: '12',
    });

    setScanned(true);
    setData(data);
  };

  if (hasPermission === null) {
    return (
      <View style={{ marginTop: 'auto', marginBottom: 'auto' }}>
        <AppText>Requesting for camera permission!</AppText>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={{ marginTop: 'auto', marginBottom: 'auto' }}>
        <AppText>No access to camera</AppText>
        <NextButton onPress={askForCameraPermission}>Allow Camera</NextButton>
      </View>
    );
  }

  return (
    <View>
      <HeaderNavigate style={styles.headerNavigate} onBack={() => false}>
        <AppText />
        <AppText style={{ color: '#000000', fontWeight: '800', fontSize: 14 }}>
          QR-scaner
        </AppText>
        <Pressable
          style={{ height: 20 }}
          onPress={() => navigation.navigate('QRInfo')}
        >
          <SvgXml xml={closeIcon} />
        </Pressable>
      </HeaderNavigate>

      <View
        style={{
          justifyContent: 'center',
        }}
      >
        <NextButton
          style={{ marginTop: 100 }}
          onPress={() => handleBarCodeCamera({ type: '', data: 'tesx' })}
        >
          Test
        </NextButton>

        {scanned && (
          <NextButton
            style={{ marginTop: 100 }}
            onPress={() => setScanned(false)}
          >
            Scan again
          </NextButton>
        )}

        {!scanned && (
          <BarCodeScanner
            onBarCodeScanned={scanned ? undefined : handleBarCodeCamera}
            style={{
              height: '90%',
              width: '100%',
            }}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerNavigate: {
    marginTop: 60,
    paddingHorizontal: '5%',
    height: 22,
    backgroundColor: '#fff',
  },
});

export default QRScaner;
