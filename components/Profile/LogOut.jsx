import React from 'react';
import { Text, StyleSheet, Pressable } from 'react-native';

export default function LogOut(props) {
    const { onPress, title = 'LOG OUT' } = props;
    return (
        <Pressable style={styles.button} onPress={onPress}>
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
        borderRadius: 4,
        elevation: 3,
    },
    text: {
        letterSpacing: 0.25,
        color: '#4F4F4F',
        fontStyle: 'normal',
        fontWeight: 600,
        fontSize: '14px',
        lineHeight: '18px'
    },
});
