import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { IExpenseItem } from '../assets/constants/dummy';

interface props {
    item: IExpenseItem;
    index: number;
}

const ExpenseItem = (props: props) => {
    const { item, index } = props
    return (
        <TouchableOpacity style={styles.main}>
            {item.icon}
            <Text style={styles.title}> {item.name}</Text>
        </TouchableOpacity>
    )
}

export default ExpenseItem

const styles = StyleSheet.create({
    main: {
        borderRadius: 5,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: 150,
        height: 100,
        backgroundColor: "#FFFFFFFF",
        marginVertical: 5,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: '500',
        color: "#000000",
        marginLeft: 10
    }
})