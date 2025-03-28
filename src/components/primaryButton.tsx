import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

interface props {
    title: string;
    onPress: Function;
}

const PrimaryButton = (props: props) => {
    const { title, onPress } = props

    return (
        <TouchableOpacity
            onPress={() => onPress()}
            style={styles.main}>
            <Text style={styles.title}>{title}</Text>
        </TouchableOpacity>
    )
}

export default PrimaryButton

const styles = StyleSheet.create({
    main: {
        width: '90%',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#F4B63F",
        alignSelf: 'center',
        borderRadius: 5
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: "#000000"
    }
})