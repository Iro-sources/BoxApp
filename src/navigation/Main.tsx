import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../screens/dashboard';
import Account from '../screens/Account';
import Assets from '../screens/Assets';
import Transactions from '../screens/Transactions';
import Budget from '../screens/Budget';
import AntDesign from 'react-native-vector-icons/AntDesign'
import Register from '../screens/auth/Register';
import Login from '../screens/auth/Login';
import { AuthContext } from '../context/AuthContext';
import AccountSubCategories from '../screens/accountSubCategories';
import { widthPercentageToDP as wp } from "react-native-responsive-screen"
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import Entypo from 'react-native-vector-icons/Entypo'
import SubCategories from '../screens/SubCategories'
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import Profile from '../screens/Profile';
import { colors } from '../assets/constants/theme';

const Stack = createNativeStackNavigator()

const Main = () => {
    const { user } = useContext(AuthContext)
    
    return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="Register" component={Register} />
    <Stack.Screen name="Login" component={Login} />
    <Stack.Screen name="Drawer" component={DrawerStack} />
    <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
        );
    };
    
const Drawer = createDrawerNavigator()
const DrawerStack = () => {
    return (
        <Drawer.Navigator screenOptions={{ headerShown: false }}>
            <Drawer.Screen name='Bottom' component={TabSack} />
        </Drawer.Navigator>
    )
}

const StackAccount = createNativeStackNavigator()

const AccountStack = () => {

    return (
        <StackAccount.Navigator screenOptions={{ headerShown: false }} >
            <StackAccount.Screen name='AccountDashboard' component={Account} />
            <StackAccount.Screen name='AccountSubCategory' component={AccountSubCategories} />
        </StackAccount.Navigator >
    )
}
const StackDashBoard = createNativeStackNavigator()

const DashboardStack = () => {

    return (
        <StackDashBoard.Navigator screenOptions={{ headerShown: false }} >
            <StackDashBoard.Screen name='Dashboard' component={Dashboard} />
            <StackDashBoard.Screen name='Subcategories' component={SubCategories} />
        </StackDashBoard.Navigator >
    )
}

const Tab = createBottomTabNavigator()
const TabSack = () => {
    return (
        <Tab.Navigator screenOptions={{
            headerShown: false,
        }}
            tabBar={props => <CustomTabBar {...props} 
            tabBar options={{showLabel: false}}/>}
            initialRouteName='Tab3'
        >
            <Tab.Screen name='Tab1' component={AccountStack} />
            <Tab.Screen name='Tab2' component={Assets} />
            <Tab.Screen name='Tab3' component={DashboardStack} />
            <Tab.Screen name='Tab4' component={Budget} />
            <Tab.Screen name='Tab5' component={Transactions} />
        </Tab.Navigator>
    )
}

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
    return (
        <View style={{
            width: '100%',
            height: 70,
            overflow: 'hidden'
        }}>

            <View style={{
                width: '100%',
                height: 250,
                backgroundColor: colors.primary,
                zIndex: -1,
                position: 'absolute',
            }}>

            </View>

            <View style={{
                backgroundColor: colors.white,
                width: wp(550),
                height: wp(990),
                borderRadius: 9999,
                position: 'absolute',
                bottom: 50,
                alignSelf: 'center',
                zIndex: 1,
                borderWidth: 3,
                borderColor: colors.footerColor
            }}>
            </View>

            <View style={{
                width: '100%',
                height: 70,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 10,
                paddingTop: 10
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

                    const getIcon = () => {
                        switch (route.name) {
                            case "Tab1":
        return (
          <View style={{ alignItems: 'center' }}>
            <FontAwesome5
              name={"university"}
              size={26}
              color={isFocused ? colors.primary : colors.white}
              style={{
                transform: isFocused ? [{ scaleX: 1.5 }] : [{ scaleX: 1 }],
              }}
            />
            {isFocused &&<Text style={{ fontSize: 16, color: isFocused ? colors.primary : colors.white }}>
              Konto
            </Text>}
          </View>
        );

         case "Tab2":
  return (
    <FontAwesome5
      name="chart-line"
      size={26}
      color={isFocused ? colors.primary : colors.white}
    />
  );           
                
                            case "Tab3":
                                return (
                                    <Image
                                        source={require('../assets/images/LogoUpdated_01.png')} 
                                        style={{
                                            width: 50,
                                            height: 50,
                                            tintColor: isFocused ? colors.primary : colors.white,
                                        }}
                                    />
                                );
         case "Tab4":
  return (
    <View style={{ alignItems: 'center' }}>
      <FontAwesome5
        name="calculator"
        size={26}
        color={isFocused ? colors.primary : colors.white}
      />
      {isFocused && (
        <Text style={{ fontSize: 14, color: colors.primary, marginTop: 2, marginBottom: 5 }}>
          Budsjett
        </Text>
      )}
    </View>
  );

return 

           case "Tab5":
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        <FontAwesome5
          name="arrow-up"
          size={26}
          color={isFocused ? colors.primary : colors.white}
          style={{ marginRight: 3 }}
        />
        <FontAwesome5
          name="arrow-down"
          size={20}
          color={isFocused ? colors.primary : colors.white}
        />
      </View>
      {isFocused && (
        <Text style={{ fontSize: 14, color: colors.primary, marginTop: 2, marginBottom:5 }}>
          Transaksjoner
        </Text>
      )}
    </View>
  );


            default:
                                return <FontAwesome5 name={"heartbeat"} size={20} color={isFocused ? colors.primary : colors.white} />
                        }
                    }

                    return (
                        <TouchableOpacity
                            key={index}
                            style={{
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: '100%',
                                flex: 1,
                            }}
                            onPress={onNavigate}
                        >

                            <View style={{
                                justifyContent: 'center',
                                alignItems: 'center',
                                width: 70,
                                height: 70,
                                ...(isFocused && {
                                    backgroundColor: colors.white,
                                    borderRadius: 100
                                })
                            }}>
                                {getIcon()}
                            </View>
                        </TouchableOpacity>
                    )

                })}
            </View>


        </View >
    );
}

export default Main

const styles = StyleSheet.create({})