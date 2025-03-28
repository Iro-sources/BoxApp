import { FlatList, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import HomeHeader from '../components/homeHeader'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { DAILY_EXPENSE, UPCOMING_EXPENSE } from '../assets/constants/dummy'
import ExpenseItem from '../components/expenseItem'
import Category from './Category'
import { useNavigation } from '@react-navigation/native'

const Dashboard = () => {
    const navigation = useNavigation();
    //const categoryData = { id: 1, name: 'Income' }; 

    const handleNavigate = () => {
      navigation.navigate('Category', { category: categoryData });
    };

    return (
        <SafeAreaView style={styles.main}>
            <HomeHeader />
          
            <ScrollView style={{ flex: 1 }}>

                <View style={styles.row}>
                    <Text style={styles.titleCategories}>Kategorier</Text>
                    <Text style={styles.more}>Se mer <AntDesign name="right" size={12} color={"#F4B63F"} /></Text>
                </View>

                <FlatList
                    data={DAILY_EXPENSE}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: '4%' }}
                    renderItem={({ item, index }) => <ExpenseItem item={item} index={index} />}
                    ItemSeparatorComponent={() => <View style={{ width: 10 }}></View>}
                />

                <View style={styles.row}>
                    <Text style={styles.titleUpcomming}>Kommende betalinger</Text>
                    <Text style={styles.more}>Se mer <AntDesign name="right" size={12} color={"#F4B63F"} /></Text>
                </View>

                <FlatList
                    data={UPCOMING_EXPENSE}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: '4%'}}
                    renderItem={({ item, index }) => <ExpenseItem item={item} index={index} />}
                    ItemSeparatorComponent={() => <View style={{ width: 10 }}></View>}
                />

            </ScrollView>

        </SafeAreaView>
    )
}

export default Dashboard

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: "#16312B"
    },
    row: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: '4%',
        marginVertical: 15
    },
    titleCategories: {
        fontSize: 16,
        fontWeight: '600',
        color: '#F4B63F',
        paddingTop:20
    },
    titleUpcomming:{ 
        fontSize: 16,
        fontWeight: '600',
        color: '#F4B63F',
        paddingTop: 15
    },
    more: {
        fontSize: 14,
        fontWeight: '400',
        color: '#F4B63F'
    }
})