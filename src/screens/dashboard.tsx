import { FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import HomeHeader from '../components/HomeHeader'
import AntDesign from 'react-native-vector-icons/AntDesign'
import ExpenseItem from '../components/expenseItem'
import { heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { PieChart } from "react-native-gifted-charts"
import Fontisto from 'react-native-vector-icons/Fontisto'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import Entypo from 'react-native-vector-icons/Entypo'
import { CATEGORIES } from '../assets/constants/catgories'
import { useNavigation } from '@react-navigation/native'
import { categoryColors, colors } from '../assets/constants/theme'


const TYPE_LIST = [ 
  { type: "Inntekt", color: categoryColors.INCOME },
  { type: "Utgift", color: categoryColors.EXPENSE },
  { type: "Investeringer", color: categoryColors.INVESTMENTS },
  { type: "Gjeld", color: categoryColors.DEBTS },
  { type: "Veldedighet", color: categoryColors.CHARITY }
] 

const TIMELINE_FILTERS = [
  { id: 1, title: "Uke" },
  { id: 2, title: "Måned" },
  { id: 3, title: "Kvartal" },
  { id: 4, title: "År" }
]

const Dashboard = () => {
  const navigation = useNavigation<any>()
  const [selectedTimeLine, setselectedTimeLine] = useState({
      id: 2,
      title: "Måned",
  })

     const getIcon = (type: string) => {
        switch (type) {
            case "INCOME":
                return <Image
          source={require("../assets/images/healthicons_low-income-level.png")}
          style={{ width: 30, height: 30, tintColor: colors.primary }}
        />
      
            case "EXPENSE":
                return <Image
                source={require("../assets/images/flowbite_wallet-solid.png")}
          style={{ width: 30, height: 30, tintColor: colors.primary }}
        />
      

            case "INVESTMENT":
                return <Image
          source={require("../assets/images/solar_graph-up-bold.png")}
          style={{ width: 30, height: 30, tintColor: colors.primary }}
        />
      
        case "DEBT":
        return <Image
          source={require("../assets/images/flat-color-icons_debt.png")}
          style={{ width: 30, height: 30, tintColor: colors.primary }}
        />
      
        case "CHARITY":
        return <Image
          source={require("../assets/images/mdi_charity.png")}
          style={{ width: 30, height: 30, tintColor: colors.primary }}
        />
    
        default:
        return <FontAwesome5 name={"heartbeat"} size={30} color={colors.primary} />
        }
    };

  const getTotalAmount = (type: string) => {
      switch (type.toUpperCase()) {
          case "INCOME": return 1200
          case "EXPENSE": return 800
          case "INVESTMENTS": return 300
          case "DEBTS": return 200
          case "CHARITY": return 100
          default: return 0
      }
  }


    const CHART_DATA = [
        { value: getTotalAmount("INCOME"), color: categoryColors.INCOME },
        { value: getTotalAmount("EXPENSE"), color: categoryColors.EXPENSE },
        { value: getTotalAmount("INVESTMENTS"), color: categoryColors.INVESTMENTS },
        { value: getTotalAmount("DEBTS"), color: categoryColors.DEBTS },
        { value: getTotalAmount("CHARITY"), color: categoryColors.CHARITY }
    ]

    return (
        <SafeAreaView style={styles.main}>
            <HomeHeader />

            <View style={{ flex: 1 }}>
                {/* OVERVIEW */}
                <View style={styles.overViewContainer}>
                    <Text style={styles.overViewTxt}>Oversikt</Text>
                    <View style={styles.row}>
                        <View style={styles.overViewSection}>
                            <PieChart
                                data={CHART_DATA}
                                radius={hp(8)}
                                initialAngle={0}
                                showTooltip={true}
                            />
                        </View>
                        <View style={styles.overViewSection}>
                            {TYPE_LIST.map((type, index) => (
                                <View key={index} style={styles.typeRow}>
                                    <View style={{ ...styles.dot, backgroundColor: type.color }} />
                                    <Text style={styles.typeTxt}>{type.type}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* FILTER */}
                <View style={styles.row2}>
                    <Text style={styles.filterTxt}>Filters</Text>
                    <Fontisto name='equalizer' color={colors.primary} size={12} />
                </View>

                {/* CHIPS */}
                <View style={styles.chipsContainer}>
                    {TIMELINE_FILTERS.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={{
                                ...styles.chip,
                                backgroundColor: selectedTimeLine.id == item.id ? colors.primary : colors.white,
                                borderColor: selectedTimeLine.id == item.id ? colors.textLight : colors.textLight,
                            }}
                            onPress={() => setselectedTimeLine(item)}
                        >
                            <Text style={{
                                ...styles.chipTxt,
                                color: selectedTimeLine.id == item.id ? colors.white : colors.textLight
                            }}>{item.title}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* ENTRIES */}
                <View style={{ height: hp(2) }} />

                <FlatList
                    data={CATEGORIES}
                    keyExtractor={(item, index) => item?.id?.toString()}
                    renderItem={({ item, index }) => (
                        <TouchableOpacity
                            style={styles.item}
                            onPress={() => {
                                navigation.navigate("Subcategories", { category: item })
                            }}
                        >
                            <View style={styles.itemIconContainer}>
                                {getIcon(item.key)}
                            </View>
                            <Text style={styles.itemType}>{item.name}</Text>
                            <Text style={styles.itemAmount}>${getTotalAmount(item.key)}</Text>
                        </TouchableOpacity>
                    )}
                    ItemSeparatorComponent={() => <View style={{ height: hp(1) }} />}
                />
            </View>
        </SafeAreaView>
    )
}

export default Dashboard

const styles = StyleSheet.create({
    main: { flex: 1, backgroundColor: colors.white,
       
    },
    overViewContainer: {
        backgroundColor: colors.textLighter,
        width: '90%',
        alignSelf: 'center',
        marginVertical: hp(2),
        borderRadius: 7,
        paddingHorizontal: '3%',
        paddingVertical: hp(1.5),
    },
    overViewTxt: {
        fontSize: 13,
        color: colors.primary,
        fontWeight: '500',
        marginBottom: hp(1)
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: hp(1),
    },
    overViewSection: {
        flex: 1,
        justifyContent: 'center',
        alignItems: "center",
    },
    typeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '70%',
        marginVertical: 2
    },
    dot: {
        width: 7,
        height: 7,
        borderRadius: 5,
        marginRight: 5
    },
    typeTxt: {
        color: colors.textLight,
        fontSize: 12
    },
    row2: {
        width: '90%',
        alignSelf: "center",
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    filterTxt: {
        fontSize: 13,
        color: colors.primary,
        fontWeight: '500',
    },
    chipsContainer: {
        width: '90%',
        alignSelf: "center",
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: hp(1)
    },
    chip: {
        borderWidth: 1,
        borderRadius: 30,
        borderColor: colors.textLight,
        paddingHorizontal: 12,
        paddingVertical: 3
    },
    chipTxt: {
        color: colors.textLight,
        fontSize: 11
    },
    item: {
        width: '90%',
        alignSelf: "center",
        backgroundColor: colors.textLighter,
        paddingHorizontal: "3%",
        paddingVertical: hp(1),
        borderRadius: 7,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    itemIconContainer: {
        width: 35,
        height: 35,
        borderRadius: 20,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10
    },
    itemType: {
        flex: 1,
        fontSize: 14,
        color: colors.primary
    },
    itemAmount: {
        fontSize: 13,
        fontWeight: 'bold',
        color: colors.primary
    }
})
