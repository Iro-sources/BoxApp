import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import { colors } from '../assets/constants/theme';
import HomeHeader from '../components/HomeHeader';
import CalenderPicker from '../components/calenderPicker';

const staticCategories = [
  { label: 'Inntekt', totalAmount: 50000 },
  { label: 'Utgift', totalAmount: 30000 },
  { label: 'Investering', totalAmount: 10000 },
  { label: 'Gjeld', totalAmount: 3000 },
  { label: 'Veldedighet', totalAmount: 13000 },
];

const COLORS = [
  '#FF5733', // Income
  '#33FF57', // Expenses
  '#3399FF', // Investments
  '#FFD700', // Debts
  '#8A2BE2', // Charity
];

const getCategoryColor = (index: number) => COLORS[index % COLORS.length];

const Dashboard = () => {
  const [selectedFilter, setSelectedFilter] = useState('This Month');

  const pieData = staticCategories.map((cat, index) => ({
    value: cat.totalAmount,
    color: getCategoryColor(index),
    text: cat.label,
  }));

  return (
    <SafeAreaView style={styles.main}>
      <HomeHeader />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content}>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerText}>👍 Your Expense Plan Looks Good</Text>
        </View>

        {/* Chart */}
        <View style={styles.chartContainer}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <PieChart
            data={pieData}
            showText
            textColor="white"
            radius={80}
            innerRadius={30}
            centerLabelComponent={() => <Text style={{ fontWeight: 'bold' }}>Total</Text>}
          />
        </View>

        {/* Filters */}
        <View style={styles.filters}>
          {['UKE', 'KVARTAL', 'ÅR'].map((label, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.chip, selectedFilter === label && styles.chipActive]}
              onPress={() => setSelectedFilter(label)}
            >
              <Text style={[styles.chipText, selectedFilter === label && styles.chipTextActive]}>
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Static Categories */}
        <View style={styles.catSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          {staticCategories.map((cat, index) => (
            <View key={index} style={styles.categoryCard}>
              <Text style={styles.categoryLabel}>{cat.label}</Text>
              <Text style={styles.amount}>${cat.totalAmount}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: 16,
  },
  banner: {
    backgroundColor: '#60A5FA',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  bannerText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  chartContainer: {
    backgroundColor: '#E5E7EB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  filters: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  chipActive: {
    backgroundColor: '#1e40af',
    borderColor: '#1e40af',
  },
  chipText: {
    color: '#333',
  },
  chipTextActive: {
    color: '#fff',
  },
  catSection: {
    marginBottom: 30,
  },
  categoryCard: {
    backgroundColor: '#E5E7EB',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
});

export default Dashboard;
