import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HomeHeader from '../components/HomeHeader'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../assets/constants/theme'

const Assets = () => {
  return (
    <SafeAreaView style={styles.container}>
      <HomeHeader />
      <View style={styles.content}>
        <Text style={styles.title}>Dine Eiendeler</Text>

        <View style={styles.assetCard}>
          <Text style={styles.assetName}>🏦 Bankkonto</Text>
          <Text style={styles.assetValue}>3 500 NOK</Text>
        </View>

        <View style={styles.assetCard}>
          <Text style={styles.assetName}>💼 Investeringer</Text>
          <Text style={styles.assetValue}>2 200 NOK</Text>
        </View>

        <View style={styles.assetCard}>
          <Text style={styles.assetName}>🏠 Eiendom</Text>
          <Text style={styles.assetValue}>25 000 NOK</Text>
        </View>

        <Text style={styles.note}>* Dette er mock data. Full funksjonalitet kommer snart.</Text>
      </View>
    </SafeAreaView>
  )
}

export default Assets

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color:colors.primaryDark,
    marginBottom: 16,
  },
  assetCard: {
    backgroundColor: colors.textLighter,
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 3,
  },
  assetName: {
    fontSize: 16,
    fontWeight: '600',
    color:colors.primaryDark
  },
  assetValue: {
    fontSize: 16,
    color: colors.primary,
    marginTop: 10,
  },
  note: {
    fontSize: 12,
    color: colors.primary,
    marginTop: 20,
    textAlign: 'center',
  },
})
