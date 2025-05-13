import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HomeHeader from '../components/HomeHeader'
import { SafeAreaView } from 'react-native-safe-area-context'
import { BarChart } from 'react-native-gifted-charts'

const Budget = () => {
  const barData = [
    { value: 3000, label: 'Jan', frontColor: '#4caf50' },
    { value: 4000, label: 'Feb', frontColor: '#2196f3' },
    { value: 3500, label: 'Mar', frontColor: '#ff9800' },
    { value: 4500, label: 'Apr', frontColor: '#9c27b0' },
  ]

  return (
    <SafeAreaView style={styles.container}>
      <HomeHeader />
      <View style={styles.content}>
        <Text style={styles.title}>Budsjettoversikt</Text>

        <View style={styles.budgetCard}>
          <Text style={styles.budgetName}>📅 Månedlig Budsjett</Text>
          <Text style={styles.budgetValue}>10 000 NOK</Text>
        </View>

        <View style={styles.budgetCard}>
          <Text style={styles.budgetName}>🛒 Forbruk denne måneden</Text>
          <Text style={styles.budgetValue}>6 500 NOK</Text>
        </View>

        <View style={styles.budgetCard}>
          <Text style={styles.budgetName}>💰 Gjenstående</Text>
          <Text style={styles.budgetValue}>3 500 NOK</Text>
        </View>

        <Text style={styles.chartLabel}>📊 Forbruk de siste månedene</Text>
        <BarChart
          barWidth={32}
          noOfSections={4}
          barBorderRadius={4}
          frontColor="lightblue"
          data={barData}
          yAxisTextStyle={{ color: '#555' }}
          xAxisLabelTextStyle={{ color: '#555' }}
        />

        <Text style={styles.note}>* Dette er mock data. Full funksjonalitet kommer snart.</Text>
      </View>
    </SafeAreaView>
  )
}

export default Budget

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
    marginBottom: 16,
  },
  budgetCard: {
    backgroundColor: '#f0f4f7',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 3,
  },
  budgetName: {
    fontSize: 16,
    fontWeight: '600',
  },
  budgetValue: {
    fontSize: 16,
    color: '#0277bd',
    marginTop: 4,
  },
  chartLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
  },
  note: {
    fontSize: 12,
    color: '#777',
    marginTop: 20,
    textAlign: 'center',
  },
})
