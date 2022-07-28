import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, View} from "react-native";
import {NextButton} from "@Components/NextButton";
import {useNavigation} from "@react-navigation/native";
import useQuery from "@Hooks/useQuery";
import {user} from "@/server";
import Toast from "react-native-toast-message";
import EmptyCardList from "@Screens/CardPatment/EmptyCardList";
import CardPaymentItem from "@Components/Profile/CardPaymentItem";

const Cards = () => {
    const navigation = useNavigation();
    const [payments, setPayments] = useState([]);

    const fetchData = async () => {
        const {data, ok, message} = await useQuery(user.getPayments());

        if (!ok) {
            Toast.show({
                type: 'error',
                text1: message,
            });
        }

        if (data) {
            setPayments(data);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <View>
            <View style={styles.content}>
                {payments?.length ? (
                    <FlatList data={payments} renderItem={CardPaymentItem}
                              keyExtractor={(item) => item.id}/>
                ) : (
                    <EmptyCardList/>
                )}
            </View>
            <View>
                <NextButton onPress={() => navigation.navigate('AddCard')}>Add card</NextButton>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    content: {
        marginVertical: 10,
        height: '81%'
    },
})

export default Cards;
