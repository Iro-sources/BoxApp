import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Feather from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'
import { colors } from '../assets/constants/theme'


const HomeHeader = () => {
    const navigation = useNavigation<any>()

    return (
         <View style={styles.main}>
            
            <TouchableOpacity onPress={() => navigation.openDrawer()}>
                <Feather name='menu' size={41} color={colors.primaryDark} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            
            <Image source={require('../assets/avatars/avatar_1.png')}
            style={styles.avatarContainer}/>     
            
            </TouchableOpacity> 
            
        </View>
    )
}

export default HomeHeader

const styles = StyleSheet.create({
    main: {
        width: "100%",
        height: 80,
        backgroundColor: colors.white,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: '4%',
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
        borderTopWidth: 5,
        borderTopColor: colors.footerColor,
        borderLeftWidth: 1,
        borderLeftColor: colors.primaryLight,
        borderRightWidth: 1,
        borderRightColor: colors.primaryLight,
        borderBottomWidth: 1,
        borderBottomColor: colors.primaryLight,
    },

    avatarContainer: {
        width: 46,
        height: 50,
        borderRadius: 25,
        borderWidth: 2, 
        borderColor: colors.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
      },
      
})