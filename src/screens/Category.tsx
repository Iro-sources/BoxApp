import React, { useContext, useEffect, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import CalenderPicker from '../components/calenderPicker';
import HomeHeader from '../components/HomeHeader';
import { getFontFamily } from '../../assets/fonts/helper';
import { API_URL } from '../config';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Category = {
  id: number;
  name: string;
};

type FormattedCategory = {
  label: string;
  value: string;
};

export const COLORS = [
  '#33FF57',
  '#FF5733',
  '#3399FF',
  '#FFD700',
  '#8A2BE2',
];

export function getCategoryColor(categoryIndex: number) {
  return COLORS[categoryIndex % COLORS.length];
}

export function generateCategoryColor(categoryName: string) {
  let hash = 0;
  for (let i = 0; i < categoryName.length; i++) {
    hash = categoryName.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = `#${((hash >> 8) & 0x00FFFFFF)
    .toString(16)
    .padStart(6, '0')}`;
  return color;
}

const Category = () => {
  const [categories, setCategories] = useState<FormattedCategory[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [subCategories, setSubCategories] = useState<FormattedCategory[]>([]);

  const { user } = useContext(AuthContext);

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      console.log('Using token:', token);

      if (!token) {
        setIsLoading(false);
        setError('Missing token. Please log in again.');
        return;
      }

      const res = await axios.get<FormattedCategory[]>(
        `${API_URL}/api/categories`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log('Fetched categories:', res.data);
      setCategories(res.data);
      setIsLoading(false);
    } catch (error: any) {
      setIsLoading(false);
      setError('Error fetching categories');

      if (axios.isAxiosError(error)) {
        console.error('Axios error response:', error.response?.data);
        console.error('Status:', error.response?.status);
        console.error('Headers:', error.response?.headers);
      } else {
        console.error('Unexpected error:', error);
      }
    }
  };

  // Fetch subcategories when a category is selected
  useEffect(() => {
    const fetchSubCategories = async () => {
      if (!selectedCategoryId) return;
      try {
        const token = await AsyncStorage.getItem('token');
        const res = await axios.get(
          `${API_URL}/api/categories/${selectedCategoryId}/subcategories`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const formatted = res.data.map((sub: any) => ({
          label: sub.name,
          value: sub.id.toString(),
        }));
        setSubCategories(formatted);
      } catch (err) {
        console.error('Error fetching subcategories', err);
      }
    };

    fetchSubCategories();
  }, [selectedCategoryId]);

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.main, { justifyContent: 'center', alignItems: 'center' }]}
      >
        <ActivityIndicator size="large" color="#0000ff" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.main}>
        <HomeHeader />
        <View style={styles.cat}>
          <Text style={{ color: 'red', fontSize: 16 }}>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.main}>
      <HomeHeader />
      <FlatList
        data={categories}
        keyExtractor={(item) => item.value}
        ListHeaderComponent={
          <View style={styles.cat}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
              Categories
            </Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <View
            style={{
              padding: 10,
              borderBottomWidth: 1,
              backgroundColor: getCategoryColor(index),
            }}
          >
            <Text
              style={{ fontSize: 16, color: '#fff' }}
              onPress={() => setSelectedCategoryId(item.value)}
            >
              {item.label}
            </Text>
          </View>
        )}
      />

      {subCategories.length > 0 && (
        <View style={styles.cat}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 20 }}>
            Subcategories:
          </Text>
          {subCategories.map((sub) => (
            <Text key={sub.value} style={{ fontSize: 16, marginVertical: 2 }}>
              • {sub.label}
            </Text>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  cat: {
    marginTop: 15,
    paddingHorizontal: 15,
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
