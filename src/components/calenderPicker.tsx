import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Dropdown } from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';

const data = [
    { label: 'Week', value: 'Week' },
    { label: 'Quater', value: 'Quater' },
    { label: 'Year', value: 'Year' },
];

const months = [
    { label: 'Jauary', value: 0 },
    { label: 'February', value: 1 },
    { label: 'March', value: 2 },
    { label: 'April', value: 3 },
    { label: 'May', value: 4 },
    { label: 'June', value: 5 },
    { label: 'July', value: 6 },
    { label: 'August', value: 7 },
    { label: 'September', value: 8 },
    { label: 'October', value: 9 },
    { label: 'November', value: 10 },
    { label: 'December', value: 11 },
];

interface ICalenderPickerProps {
    onSelect: Function;
}

const CalenderPicker = (props: ICalenderPickerProps) => {
    const { onSelect = () => { } } = props

    const [value, setValue] = useState('');
    const date = new Date()

    const handleSelect = (type: string) => {
        onSelect(type)
    }


    return (
        <View style={styles.main}>

            <View style={styles.options}>
                <ScrollView style={{ flex: 1 }} horizontal={true}>

                    {
                        months.filter((x) => x.value <= date.getMonth()).map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => handleSelect(item.label)}
                                style={styles.option}>
                                <Text style={styles.optionTxt}>{date.getMonth() == item.value ? "Current Month" : item.label}</Text>
                            </TouchableOpacity>
                        ))
                    }

                </ScrollView>
            </View>

            <View style={styles.categories}>
                <Dropdown
                    style={[styles.dropdown,]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    iconStyle={styles.iconStyle}
                    data={data}
                    search={false}
                    maxHeight={220}
                    placeholder='Select'
                    labelField="label"
                    valueField="value"
                    value={value}
                    onChange={item => {
                        setValue(item.value);
                        handleSelect(item.label)
                    }}
                />
            </View>

        </View>
    )
}

export default CalenderPicker

const styles = StyleSheet.create({
    main: {
        width: '90%',
        alignSelf: 'center',
        marginVertical: 10,
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: 'center',
        minHeight: 50,
        borderRadius: 5,
        backgroundColor: "#999999"
    },
    options: {
        flex: 1
    },
    categories: {
        width: 100,
        marginLeft: 10,
        borderWidth: 1 / 2,
        borderColor: "#FFFFFF"
    },
    container: {
        backgroundColor: 'white',
        padding: 16,
    },
    dropdown: {
        height: 50,
        borderColor: 'gray',
        borderWidth: 0,
        borderRadius: 8,
        paddingHorizontal: 8,
    },
    icon: {
        marginRight: 5,
    },
    label: {
        position: 'absolute',
        backgroundColor: 'white',
        left: 22,
        top: 8,
        zIndex: 999,
        paddingHorizontal: 8,
        fontSize: 14,
    },
    placeholderStyle: {
        fontSize: 16,
        color: "#FFFFFF"
    },
    selectedTextStyle: {
        fontSize: 16,
        color: "#FFFFFF"
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
    option: {
        width: 100,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    optionTxt: {
        color: "#FFFFFF",
        fontWeight: "600"
    }
})