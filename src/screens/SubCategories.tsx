import { StyleSheet, Text, SafeAreaView, View, TouchableOpacity, Modal, TextInput, Alert, Button} from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import Category from './Category'
import CommonHeader from '../components/CommonHeader'
import { useNavigation, useRoute } from '@react-navigation/native'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { SUB_CATEGORIES } from '../assets/constants/catgories'
import { getFontFamily } from '../../assets/fonts/helper'
import PrimaryButton from '../components/primaryButton'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'
import { API_URL } from '../config'
import AsyncStorage from '@react-native-async-storage/async-storage'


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
const SubCategory = () => {
  const route = useRoute();
  const category = route.params?.category as Category;
  const styles = styles_(category);
  const { user } = useContext(AuthContext);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [subCategoryName, setSubCategoryName] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [customSubCategories, setCustomSubCategories] = useState<SubCategory[]>([]);

  // Fetch existing subcategories for the selected category
  useEffect(() => {
    getSubCategories();
  }, [category?.id]);

  const getSubCategories = async () => {
  try {
    const token = await AsyncStorage.getItem('token'); // Or however you store it

    const response = await axios.get(
      `${API_URL}/api/subcategories?category_id=${category.id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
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

      // Update state if the subcategory was added successfully
      if (response.status === 200) {
        Alert.alert('Success', 'Subcategory added!');
        setCustomSubCategories((prev) => [...prev, response.data]); // Add new subcategory to list
        setSubCategoryName(''); // Clear input field
        setModalVisible(false); // Close modal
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
     
      <CommonHeader title={category?.name || "SubCategory"}/>
      <View style={styles.CatBox}> 
      {
          <View style={styles.category}>
            <Text style={styles.CategoryText}>{category.name}</Text>
           {/*  <View style={styles.incons}>
              <AntDesign name='edit' size={20} color={"#FF0000"} style={{marginRight:10}}/>
              <AntDesign name='delete' size={20} color={"#FF0000"}/>
            </View> */}
          </View>
      }
      </View>
      <TouchableOpacity onPress ={() => setModalVisible(true)}
      style={styles.FabBtn}>
        <AntDesign name='plus' size={20} color={"#F4B63F"}/>
      </TouchableOpacity>

      <Modal visible={modalVisible}
      transparent={true}
      animationType='slide'
      onRequestClose={()=>setModalVisible(false)}>
        <View style={styles.modal}>
          <View style={styles. modalContainer}>
            <TextInput
            style={styles.input}
            value={subCategoryName}
            onChangeText={(txt: string)=>setSubCategoryName(txt)}
                        />

         {/*  <PrimaryButton
            title='Add Subcategory'
            isLoading={isLoading}
            onPress={() => handleAdd()}
                        /> */}
           <Button
        title={isLoading ? 'Adding...' : 'Add Subcategory'}
        onPress={handleAdd}
        disabled={isLoading} // Disable button while loading
      />              
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

export default SubCategory

const styles_ = (category: any) => StyleSheet.create({
    main:{
        flex: 1,
        backgroundColor:"#FFFFFF"
    },
    CatBox:{
      paddingTop: 20
    },
    FabBtn:{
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
    category:{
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
    CategoryText:{
    fontFamily:  getFontFamily('Inter', 700),
    fontSize: 20,
    color: 'black'
    },
    incons:{
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'

    },
    modal:{
      flex: 1,
      backgroundColor:"#46556180",
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContainer:{
      width: "90%",
      paddingVertical: 20,
      paddingHorizontal: '4%',
      borderRadius: 10,
      backgroundColor: "FFFFFF"
    },

    input:{
      width: '90%',
      height: 50,
      borderWidth: 1,
      alignSelf: 'center',
      paddingHorizontal: 10,
      color:  "#000000",
      marginBottom: 15
    },
    button:{
      backgroundColor: "#0E696F" 
    }
})