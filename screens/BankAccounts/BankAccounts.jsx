import React, {useState} from 'react';
import {FlatList, StyleSheet, View} from "react-native";
import CardPaymentItem from "@Components/Profile/CardPaymentItem";
import {NextButton} from "@Components/NextButton";
import {useNavigation} from "@react-navigation/native";
import EmptyBankAccounts from "@Screens/BankAccounts/EmptyBankAccounts";

const BankAccounts = () => {
    const navigation = useNavigation();
    const [bankAccounts, setBankAccounts] = useState([]);

    return (
        <View>
            <View style={styles.content}>
                {bankAccounts?.length ? (
                    <FlatList data={bankAccounts} renderItem={CardPaymentItem}
                              keyExtractor={(item) => item.id}/>
                ) : (
                    <EmptyBankAccounts/>
                )}
            </View>
            <View>
                <NextButton onPress={() => navigation.navigate('AddBankAccount')}>Add bank account</NextButton>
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

export default BankAccounts;