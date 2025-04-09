import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../screens/dashboard';
import Account from '../screens/Category';
import Assets from '../screens/Assets';
import Transactions from '../screens/Transactions';
import Budget from '../screens/Budget';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Register from '../screens/auth/Register';
import Login from '../screens/auth/Login';
import Category from '../screens/Category';
import SubCategory from '../screens/SubCategory';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import { colors } from '../assets/constants/theme';
import Profile from '../screens/Profile';


const Stack = createNativeStackNavigator()
const Main = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
             <Stack.Screen name="Welcome" component={WelcomeScreen}/>
            <Stack.Screen name='Register' component={Register}/> 
            <Stack.Screen name='Login' component={Login}/> 
            <Stack.Screen name='Drawer' component={DrawerStack}/>
            <Stack.Screen name="Profile" component={Profile}/>

        </Stack.Navigator>
    )
}

const Drawer = createDrawerNavigator()
const DrawerStack = () => {
    return (
        <Drawer.Navigator screenOptions={{ headerShown: false }}>
            <Drawer.Screen name='Læring og rådgivning?' component={TabSack} />
            <Drawer.Screen name='Planlagte betalinger' component={TabSack} />
            <Drawer.Screen name='Sparemål' component={TabSack} />
        </Drawer.Navigator>
    )
}


const StackCategory = createNativeStackNavigator()
const StackCategories = () => {
    return (
        <StackCategory.Navigator screenOptions={{ headerShown: false }}>
            <StackCategory.Screen name='Category'component={Category} />
            <StackCategory.Screen name='SubCategory'component={SubCategory}/>
        </StackCategory.Navigator>
    )
}

const Tab = createBottomTabNavigator()
const TabSack = () => {
    return (
        <Tab.Navigator screenOptions={{
            headerShown: false,
        }}
            tabBar={props => <CustomTabBar {...props} />}
            initialRouteName='Dashboard'
        >
            <Tab.Screen name='Category' component={StackCategories} />
            <Tab.Screen name='Assets' component={Assets} />
            <Tab.Screen name='Dashboard' component={Dashboard} />
            <Tab.Screen name='Transactions' component={Transactions} />
            <Tab.Screen name='Budget' component={Budget} />
        </Tab.Navigator>
    )
}


const CustomTabBar = ({ state, descriptors, navigation }: any) => {
    return (
        <View style={{
            width: '100%',
            height: 90,
            backgroundColor: colors.primary,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            {state.routes.map((route: any, index: number) => {
                const { options } = descriptors[route.key];
                const isFocused = state.index === index;

                const onNavigate = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name, route.params);
                    }
                }

                const geticon = () => {
                    switch (route.name) {
                        case "Category":
                            return "calculator"
                        case "Assets":
                            return "linechart"
                        case "Transactions":
                            return "wallet"
                        case "Budget":
                            return "piechart"

                        default:
                            return "Dashboard"
                    }
                }

                return (
                    <TouchableOpacity
                        key={index}
                        style={{
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: '100%',
                            ...(route.name == "Dashboard" ? {
                                width: 100,
                                overflow: 'hidden'
                            } : { flex: 1 }),
                        }}
                        onPress={onNavigate}
                    >
                        {
                            route.name == "Dashboard" ?
                                <Image
                                    source={require('../assets/images/savings.png')}
                                    style={{
                                        width: 100,
                                        height: 80,
                                    
                                    }}
                                />
                                :
                                <AntDesign name={geticon()} size={45} color={isFocused ? colors.footerColor : colors.white} />
                        }
                    </TouchableOpacity>
                )
            })}
        </View>
    );
}


export default Main

const styles = StyleSheet.create({})