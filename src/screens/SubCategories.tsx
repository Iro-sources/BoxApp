import { StyleSheet, Text, SafeAreaView, View, TouchableOpacity, Modal, TextInput, Alert, Button, FlatList } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import CommonHeader from '../components/CommonHeader';
import { useRoute } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { getFontFamily } from '../../assets/fonts/helper';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { API_URL } from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SubCategory {
  id: number;
  category_id: number;
  name: string;
  created_by_user: number;
}

interface Category {
  id: number;
  name: string;
}

const SubCategories = () => {
  const route = useRoute();
  const category = route.params?.category as Category;
  const styles = styles_(category);
  const { user } = useContext(AuthContext);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [subCategoryName, setSubCategoryName] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [customSubCategories, setCustomSubCategories] = useState<SubCategory[]>([]);

  useEffect(() => {
    if (category?.id) {
      console.log('Fetching subcategories for category:', category);
      getSubCategories(category.id);
    }
  }, [category?.id]);

  const getSubCategories = async (categoryId: number) => {
  try {
    const token = await AsyncStorage.getItem('token');
    const response = await axios.get(
      `${API_URL}/api/categories/${categoryId}/subcategories`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setCustomSubCategories(response.data);
  } catch (error) {
    console.error('Error fetching subcategories:', error);
  }
};


  const handleAdd = async () => {
    if (!subCategoryName) {
      Alert.alert('Error', 'Subcategory name cannot be empty');
      return;
    }

    setIsLoading(true);
    const token = await AsyncStorage.getItem('token');
    const category_id = category?.id;
    const user_id = user?.id;

    if (!category_id || !user_id) {
      Alert.alert('Error', 'Category or User ID is missing.');
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/subcategories`,
        {
          category_id: category_id,
          name: subCategoryName,
          created_by_user: user_id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.status === 200) {
        Alert.alert('Success', 'Subcategory added!');
        setCustomSubCategories((prev) => [...prev, response.data]);
        setSubCategoryName('');
        setModalVisible(false);
      }
    } catch (err) {
      console.error('Error adding subcategory', err);
      Alert.alert('Error', 'Could not add subcategory.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.main}>
      <CommonHeader title={category?.name || "SubCategory"} />

      {/* Display main category name */}
      <View style={styles.category}>
        <Text style={styles.CategoryText}>{category.name}</Text>
      </View>

      {/* Display all subcategories */}
      <FlatList
        data={customSubCategories}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => {
          console.log('Rendering subcategory:', item);
          return (
            <View style={styles.category}>
              <Text style={styles.CategoryText}>{item.name}</Text>
            </View>
          );
        }}
      />

      {/* Add new subcategory FAB */}
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.FabBtn}>
        <AntDesign name='plus' size={20} color={"#F4B63F"} />
      </TouchableOpacity>

      {/* Modal for adding subcategory */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType='slide'
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modal}>
          <View style={styles.modalContainer}>
            <TextInput
              style={styles.input}
              value={subCategoryName}
              onChangeText={(txt: string) => setSubCategoryName(txt)}
              placeholder="Enter subcategory name"
              placeholderTextColor="#999"
            />
            <Button
              title={isLoading ? 'Adding...' : 'Add Subcategory'}
              onPress={handleAdd}
              disabled={isLoading}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default SubCategories;

const styles_ = (category: any) => StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: "#FFFFFF"
  },
  FabBtn: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: '#0E696F',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 10,
    right: 10,
    position: 'absolute'
  },
  category: {
    marginTop: 10,
    borderWidth: 1,
    width: '90%',
    height: 50,
    borderRadius: 5,
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '3%'
  },
  CategoryText: {
    fontFamily: getFontFamily('Inter', 700),
    fontSize: 18,
    color: 'black'
  },
  modal: {
    flex: 1,
    backgroundColor: "#46556180",
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: "90%",
    paddingVertical: 20,
    paddingHorizontal: '4%',
    borderRadius: 10,
    backgroundColor: "#FFFFFF"
  },
  input: {
    width: '90%',
    height: 50,
    borderWidth: 1,
    alignSelf: 'center',
    paddingHorizontal: 10,
    color: "#000000",
    marginBottom: 15
  }
});
