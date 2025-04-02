import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Feather from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'
import { colors } from '../assets/constants/theme';

interface props {
    title: string;
    showLeftButton?: boolean;
}


const CommonHeader = (props: props) => {
    const { title, showLeftButton = true } = props
    const navigation = useNavigation<any>()
    

    return (
        <View style={styles.main}>

           {/*  {
                showLeftButton ?
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Feather name='arrow-left' size={30} color={"#000000"} />
                    </TouchableOpacity>
                    :
                    <View></View>
            } */}

            <Text style={styles.title}>{title}</Text>

            <View></View>

        </View>
    )
}

export default CommonHeader

const styles = StyleSheet.create({
    main: {
        width: "100%",
        height: 60,
        backgroundColor: colors.white,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: '4%'
    },
   
})








