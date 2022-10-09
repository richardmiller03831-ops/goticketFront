import React, { useEffect, useMemo, useState } from 'react';
import Selector from '@Components/UI/Selector';
import { FlatList, View } from 'react-native';
import GuestItem from '@Components/Event/GuestItem';
import { Wrapper } from '@Components/Wrapper';
import makeQuery from '@/helpers/makeQuery';
import { guest, staticFile } from '@/server';
import Toast from 'react-native-toast-message';
import GlobalLoader from '@Components/GlobalLoader';

const GuestContainer = ({ onSelectGuest, eventId }) => {
  const [guestList, setGuestList] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [loading, setLoading] = useState(false);

  const filters = useMemo(() => {
    return guestList.reduce(
      (acc, curr) => {
        if (!acc.some((element) => element.name === curr.status)) {
          acc.push({ name: curr.status, count: 1 });
        } else {
          acc = acc.map((element) =>
            element.name === curr.status
              ? { ...element, count: element.count + 1 }
              : element
          );
        }
        return acc;
      },
      [{ name: 'all', count: guestList.length }]
    );
  }, [guestList]);

  const filteredGuestList = useMemo(() => {
    return guestList.filter((item) =>
      !selectedFilter?.name || selectedFilter?.name === 'all'
        ? true
        : item.status === selectedFilter.name
    );
  }, [guestList, selectedFilter]);

  const fetchData = async () => {
    setLoading(true);
    const { data, message, ok } = await makeQuery(guest.getList(eventId));

    if (!ok) {
      Toast.show({
        type: 'error',
        text1: message,
      });
    }

    const mapData = data.map((item) => ({
      id: item.id,
      status: item.status,
      name: `${item.user.name} ${item.user.surname}`,
      ticketName: item.ticket.name,
      ticketsNum: item.ticket.totalCount,
      userAvatar: staticFile.getStatic(item.user.avatar),
    }));

    setGuestList(mapData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onChangeGuest = async () => {
    await fetchData();
  };

  return (
    <Wrapper style={{ marginTop: 70 }}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <Selector
          selectValue={selectedFilter}
          selectors={filters}
          onChange={setSelectedFilter}
          styleButton={{ paddingHorizontal: 20 }}
          styleContainer={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
          }}
          getLabel={(item) =>
            `${item.name.charAt(0).toUpperCase() + item.name.slice(1)} (${
              item.count
            })`
          }
        />
      </View>
      {loading ? (
        <GlobalLoader />
      ) : (
        <FlatList
          data={filteredGuestList}
          renderItem={({ item }) => (
            <GuestItem
              {...item}
              key={item.id}
              onSelectGuest={onSelectGuest}
              onChangeGuest={onChangeGuest}
            />
          )}
        />
      )}
    </Wrapper>
  );
};

export default GuestContainer;
