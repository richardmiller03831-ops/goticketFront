import makeQuery from '@/helpers/makeQuery';
import axios from 'axios';

const getAddressByCity = async (city) => {
  const { data, ok, message } = await makeQuery(
    axios.get(
      `https://us1.locationiq.com/v1/search?key=pk.77a0ccca9b33810bdc977e150c92d408&q=${city}&format=json`
    )
  );

  if (!ok) {
    Toast.show({
      type: 'error',
      text1: message,
    });

    return;
  }

  const candidateData = data?.length ? data[0] : data;
  return {
    city: city,
    country: candidateData.display_name.split(',').slice(-2).join(', '),
    location: {
      lat: candidateData.lat,
      lon: candidateData.lon,
    },
  };
};

const getAddressByLocation = async ({ lat, lon }) => {
  const { data, ok, message } = await makeQuery(
    axios.get(
      `https://us1.locationiq.com/v1/reverse?key=pk.77a0ccca9b33810bdc977e150c92d408&lon=${lon}&lat=${lat}&format=json`
    )
  );

  if (!ok) {
    Toast.show({
      type: 'error',
      text1: message,
    });

    return;
  }

  return {
    city: data.address.town || data.address.city,
    country: data.address.country,
    location: {
      lat: data.lat,
      lon: data.lon,
    },
  };
};

export default {
  getAddressByCity,
  getAddressByLocation,
};
