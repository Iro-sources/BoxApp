import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Feather from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'


const HomeHeader = () => {
    const navigation = useNavigation<any>()

    return (
        <View style={styles.main}>
            <TouchableOpacity onPress={() => navigation.openDrawer()}>
                <Feather name='menu' size={30} color={"#000000"} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            
            <Feather name='user' size={30} color="#000000"style={styles.avatar}/>
            </TouchableOpacity> 
        </View>
    )
}

export default HomeHeader

const styles = StyleSheet.create({
    main: {
        width: "100%",
        height: 60,
        backgroundColor: "#D9D9D9",
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: '4%'
    },
    avatar: {
        paddingLeft: 50,
        width: 100,
        height: 40,
        borderRadius: 30
    }
})