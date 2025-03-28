import React, { useContext, useEffect, useState } from 'react'
import { SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View, Text, FlatList, ActivityIndicator } from 'react-native'
import { PieChart } from "react-native-gifted-charts"
import CalenderPicker from '../components/calenderPicker'
import HomeHeader from '../components/homeHeader'
import SubCategory from './SubCategory'
import { CATEGORIES } from '../assets/constants/Categories'
import { getFontFamily } from '../../assets/bootsplash/fonts/helper'
import { API_URL } from '../config'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Category = {
  id: number;
  name: string;
};

type FormattedCategory = {
  label: string;
  value: string;
};

export const COLORS = [
  "#33FF57",  // Color 1 (for Income)
  "#FF5733",  // Color 2 (for Expenses)
  "#3399FF",  // Color 3 (for Savings)
  "#FFD700",  // Color 4 (for Debts)
  "#8A2BE2",  // Color 5 (for Investments)
];

// Function to get a category color based on index
export function getCategoryColor(categoryIndex: number) {
  return COLORS[categoryIndex % COLORS.length] // Cycles through the color array
}

// Function to generate a category color dynamically based on name
export function generateCategoryColor(categoryName: string) {
  let hash = 0
  for (let i = 0; i < categoryName.length; i++) {
    hash = categoryName.charCodeAt(i) + ((hash << 5) - hash)
  }
  const color = `#${((hash >> 8) & 0x00FFFFFF).toString(16).padStart(6, '0')}`
  return color
}
const Category = () => {
  const [categories, setCategories] = useState<FormattedCategory[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const { user } = useContext(AuthContext);

  // Use colors dynamically based on the category
 /*  const incomeColor = getCategoryColor(0);
  const incomeCategoryColor = generateCategoryColor('Income');

  const expenseColor = getCategoryColor(1);
  const expenseCategoryColor = generateCategoryColor('Expenses');

  const savingsColor = getCategoryColor(2);
  const investmentsCategoryColor = generateCategoryColor('Investments');

  const debtsColor = getCategoryColor(3);
  const debtsCategoryColor = generateCategoryColor('Debts');

  const charityColor = getCategoryColor(4);
  const charityCategoryColor = generateCategoryColor('Charity'); */
  // Define a list of colors


  useEffect(() => {
    getCategories();
  }, []);
  

  // Function to fetch categories
  const getCategories = async (): Promise<void> => {
    setIsLoading(true); 
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get<FormattedCategory[]>(`${API_URL}/api/categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
  
      console.log('Fetched categories:', res.data); 
      setCategories(res.data); 
  
      setIsLoading(false); 
    } catch (error) {
      setIsLoading(false); 
      setError('Error fetching categories');
      console.error('Error fetching categories:', error);
    }
  };
  
  if (isLoading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }
  if (error) {
    return <Text>{error}</Text>;
  }
  
  return (
    <SafeAreaView style={styles.main}>
      <HomeHeader />
      <ScrollView style={{ flex: 1 }}>
        <CalenderPicker onSelect={(type: string) => console.log(type)} />

        <View style={styles.cat}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
        Categories
      </Text>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.value} 
        renderItem={({ item, index }) => (
          <View
            style={{
              padding: 10,
              borderBottomWidth: 1,
              backgroundColor: getCategoryColor(index), 
            }}
          >
            <Text style={{ fontSize: 16, color: '#fff' }}>{item.label}</Text>
          </View>
        )}
      />
    </View>

        {/* <View style={styles.piechart}>
          <PieChart
            data={data} // Ensure you have `data` properly defined
            radius={100}
            initialAngle={1.5708}
            showTooltip={true}
          />
        </View> */}
       {/*  */}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  cat:{
    marginTop: 15
  },
  piechart: {
    marginTop: 20,
    alignItems: 'center',
  },
  barChart: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
});

export default Category;

    {/* <SafeAreaView style={styles.main}>
      <HomeHeader />
      <ScrollView style={{ flex: 1 }} */}
       /*  <CalenderPicker
          onSelect={(type: string) => console.log(type)}
        /><View style={styles.piechart}>
          <PieChart
            data={data}
            radius={100}
            initialAngle={1.5708}
            showTooltip={true}
          />
        </View>
        {categories.map((cat) => (
        <View key={cat.id}>
          <Text style={{ color: generateCategoryColor(cat.name) }}>
            {cat.name}
          </Text>
        <View style={styles.barChart}>
          {
            categories.map((bar, index) => (
              <View key={index.id} style={styles.bar}>
                <Text style={styles.barTitle}>{bar.name}</Text>
                <View style={{ flex: 1, height: 30 }}>
                 */ {/*  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate("SubCategory", {category: bar})
                    }}
                    style={{
                      width: bar.value?.toString() + "%",
                      height: "100%",
                      backgroundColor: bar.color,
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}>
                  </TouchableOpacity> */}
                /* </View>
              </View>
            ))
          }
        </View>

      </ScrollView>
 */
  /*   </SafeAreaView>
  )
} */
