import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import BootSplash from "react-native-bootsplash";
import { NavigationContainer } from '@react-navigation/native';
import Main from './src/navigation/Main';
import { AuthProvider } from './src/context/AuthContext';


const App = () => {

  useEffect(() => {
    BootSplash.hide({ fade: false })
  }, [])


  return (
    <AuthProvider> 
    <NavigationContainer>
      <Main />
    </NavigationContainer>
    </AuthProvider>
  )
}

  {/* <AuthProvider> 
  <NavigationContainer>
    <TransactionProvider>
      <Main />
    </TransactionProvider>
  </NavigationContainer>
</AuthProvider> */}

export default App

const styles = StyleSheet.create({})