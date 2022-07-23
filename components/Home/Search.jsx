import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {HeaderNavigate} from '@Components/Profile/HeaderNavigate';
import {
    Image,
    Pressable,
    StyleSheet,
    View,
    FlatList,
} from 'react-native';
import AppText from '@Components/AppText';
import {Wrapper} from '@Components/Wrapper';
import arrowBackIcon from '@Assets/arrowBackIcon.svg';
import {SvgXml} from 'react-native-svg';
import {Like} from '@Components/Like';
import {SearchBackdrop} from './SearchBackdrop';
import bottomArrowIcon from '@Assets/bottomArrowIcon.svg';
import {useNavigation} from '@react-navigation/native';
import {AppIconInput} from '../AppIconInput';
import Toast from 'react-native-toast-message';
import dayjs from 'dayjs';
import {store, useSnapshot} from '@/globalState';

import searchIcon from '@Assets/searchIcon.svg';
import searchCrash from '@Assets/searchCrash.svg';
import useQuery from '@/hooks/useQuery';
import {event} from '@/server';
import objectToQuery from "@Helpers/objectToQuery";

const SearchCard = ({name = '', date = '', location = '', img = null}) => {
    return (
        <View
            style={{
                paddingLeft: 10,
                paddingRight: 10,
            }}
        >
            <View
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                }}
            >
                <View>
                    <View style={{width: 126, height: 102, marginRight: 14}}>
                        {img ? (
                            <Image source={img}/>
                        ) : (
                            <SvgXml xml={searchCrash} height='100%' width='100%'/>
                        )}
                    </View>
                </View>
                <View>
                    <View style={styles.info}>
                        <AppText
                            weight={500}
                            style={{
                                fontSize: 16,
                                color: '#4F4F4F',
                                lineHeight: 19,
                                flexWrap: 'wrap',
                                marginBottom: 6,
                            }}
                        >
                            {name}
                        </AppText>

                        <AppText style={[styles.textInfo, {marginBottom: 2}]}>
                            {date}
                        </AppText>
                        <AppText style={[styles.textInfo, {marginBottom: 6}]}>
                            {location}
                        </AppText>
                        <View
                            style={{
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'flex-end',
                            }}
                        >
                            <Pressable onPress={() => alert('GO TO TICKETS')}>
                                <AppText
                                    weight={500}
                                    size={12}
                                    style={{textTransform: 'uppercase'}}
                                >
                                    Go to tickets
                                </AppText>
                            </Pressable>
                            {/* <View style={{ marginLeft: 10 }}> */}
                            <Like style={{right: 0}}/>
                            {/* </View> */}
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

const renderItem = ({item}) => {
    const formattedDate = dayjs(item.date).format('MMM DD, YYYY at HH:mm');

    return (
        <View style={{marginBottom: 10}}>
            <SearchCard
                name={item.name}
                date={formattedDate}
                location={item.location}
            />
        </View>
    );
};

export const HomeSearch = () => {
    const snapshot = useSnapshot(store);
    const [selectedSort, setSelectedSort] = useState({
        label: 'relevance',
        value: 'date',
    });

    const [showBackdrop, setShowBackdrop] = useState(false);
    const [searchText, setSearchText] = useState('');

    const [cards, setCards] = useState([]);

    useEffect(() => {
        (async () => {
            const params = objectToQuery({
                sortBy: selectedSort.value,
                userLocation: snapshot.userCurrentLocation,
                query: searchText
            })

            const {message, ok, data} = await useQuery(
                event.getList(params)
            );

            if (!ok) {
                Toast.show({
                    type: 'error',
                    text1: message,
                });
                return;
            }
            const mappedData = data.map((event) => ({
                id: event.id,
                name: event?.name,
                date: event?.endDate,
                location: event?.address,
            }));

            setCards(mappedData);
        })();
    }, [selectedSort, snapshot?.userCurrentLocation, searchText]);

    const navigation = useNavigation();

    return (
        <>
            <SafeAreaView>
                <HeaderNavigate style={styles.headerNavigate}>
                    <Pressable onPress={() => navigation.navigate('TabNavigation')}>
                        <SvgXml xml={arrowBackIcon}/>
                    </Pressable>

                    <Pressable
                        onPress={() => navigation.navigate('CitySelect')}
                        style={[
                            styles.centeredItem,
                            {
                                marginLeft: 'auto',
                                marginRight: 'auto',
                            },
                        ]}
                    >
                        <AppText style={{marginRight: 6}}>Kharkiv</AppText>
                        <SvgXml xml={bottomArrowIcon}/>
                    </Pressable>
                </HeaderNavigate>
                <Wrapper style={{marginTop: 70}}>
                    <AppIconInput
                        icon={searchIcon}
                        onChangeText={setSearchText}
                        value={searchText}
                        placeholder='Search'
                        style={{marginBottom: 20}}
                    />
                    <View
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginBottom: 20,
                        }}
                    >
                        <AppText weight={500}>
                            {cards.length} event{cards.length > 1 ? 's' : ''}
                        </AppText>
                        <Pressable
                            style={styles.centeredItem}
                            onPress={() => setShowBackdrop(true)}
                        >
                            <AppText weight={500}>sort by: {selectedSort?.label}</AppText>
                            <SvgXml xml={bottomArrowIcon}/>
                        </Pressable>
                    </View>
                </Wrapper>
                <View style={{paddingBottom: 330}}>
                    <FlatList
                        data={cards}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                    />
                </View>
            </SafeAreaView>
            <SearchBackdrop
                setShowBackdrop={setShowBackdrop}
                showBackdrop={showBackdrop}
                setSelectedSort={setSelectedSort}
            />
        </>
    );
};

const styles = StyleSheet.create({
    centeredItem: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerNavigate: {
        width: '100%',
        height: 70,
        alignItems: 'flex-end',
        paddingHorizontal: 25,
        position: 'absolute',
        zIndex: 2,
        backgroundColor: 'white',
    },

    checkBoxWrapper: {
        width: '23.3%',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 22,
        marginRight: 30,
    },
    checkBoxContainer: {
        width: '23.3%',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 22,
        marginRight: 30,
    },
    placeText: {
        color: '#BDBDBD',
        fontSize: 14,
    },

    textInfo: {
        marginTop: 3,
        fontWeight: '400',
        fontSize: 12,
        color: '#5B5B5B',
        lineHeight: 17,
        flexWrap: 'wrap',
        maxWidth: '80%',
    },
});
