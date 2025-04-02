import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HomeHeader from '../components/HomeHeader'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Assets = () => {
  return (
    <SafeAreaView>
      <Text>Formue</Text>
      <HomeHeader/>
    </SafeAreaView>
  )
}

export default Assets

const styles = StyleSheet.create({})