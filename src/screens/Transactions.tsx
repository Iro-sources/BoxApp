import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DropdownComponent from '../components/CategoryDropdown';
import { API_URL } from '../config';
import { colors } from '../assets/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeHeader from '../components/HomeHeader';
import WalletDropdown from '../components/WalletDropDown';
import Account from './Account';


const TransactionForm: React.FC = () => {
  const [categories, setCategories] = useState<{ label: string; value: string }[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [subCategories, setSubCategories] = useState<{ label: string; value: string }[]>([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [selectedWallet, setSelectedWallet] = useState<Account | null>(null);
  const [amount, setAmount] = useState('');
  const [transactionDate, setTransactionDate] = useState('');
  const [note, setNote] = useState('');


  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const res = await axios.get(`${API_URL}/api/categories`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCategories(res.data);
      } catch (err) {
        console.error('Error fetching categories', err);
      }
    };

    fetchCategories();
  }, []);

 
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

  
  const fetchWallets = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/api/wallets`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      console.error('Failed to fetch wallets:', error);
      return [];
    }
  };

  const handleSubmit = async () => {
  if (
    !selectedWallet ||
    !selectedCategoryId ||
    !selectedSubCategory ||
    !amount ||
    !transactionDate
  ) {
    Alert.alert('Oops!', 'Alle felt må fylles ut ✍️');
    return;
  }

  const numericAmount = parseFloat(amount);

  if (selectedWallet.amount < numericAmount) {
    Alert.alert('Feil', 'Du har ikke nok saldo i denne kontoen.');
    return;
  }

  try {
    const token = await AsyncStorage.getItem('token');
    console.log("Token:", token);

    // Post transaction data
    await axios.post(
      `${API_URL}/api/transactions`,
      {
        name: selectedWallet.name,
        subcategory_id: selectedSubCategory,
        amount: numericAmount,
        transaction_date: transactionDate,
        note,
        wallet_id: selectedWallet.id,
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    Alert.alert('Suksess', 'Transaksjonen er registrert!');

    // Reset form fields
    setAmount('');
    setTransactionDate('');
    setNote('');
    setSelectedCategoryId('');
    setSelectedSubCategory('');
    setSelectedWallet(null);

    // Update the wallet balance
    const updatedWallet = {
      ...selectedWallet,
      amount: selectedWallet.amount - numericAmount,  // Manually update the balance
    };

    setSelectedWallet(updatedWallet);  // Update the selected wallet in state

    // Optionally, re-fetch wallets to reflect any backend changes
    // fetchWallets();  // Uncomment if you have a fetchWallets function

  } catch (err) {
    console.error('Transaction error', err);
    Alert.alert('Feil', 'Kunne ikke registrere transaksjonen.');
  }
};


  return (
    <View style={styles.main}>
      <HomeHeader />
      <View style={styles.container}>
        <View style={styles.form}>
          <Text style={styles.title}>Velg kategori:</Text>
          <DropdownComponent data={categories} value={selectedCategoryId} setValue={setSelectedCategoryId} placeholder="Velg kategori" />

          {selectedCategoryId && subCategories.length > 0 && (
            <>
              <Text style={styles.title}>Velg Underkategori:</Text>
              <DropdownComponent data={subCategories} value={selectedSubCategory} setValue={setSelectedSubCategory} placeholder="Velg Underkategori" />
            </>
          )}

          <Text style={styles.title}>Velg Konto:</Text>
          <WalletDropdown selectedWallet={selectedWallet} setSelectedWallet={setSelectedWallet} />

          <Text style={styles.title}>Beløp:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            placeholder="Skriv inn beløp"
            placeholderTextColor={colors.primary}
          />

          <Text style={styles.title}>Transaksjonsdato (YYYY-MM-DD)</Text>
          <TextInput
            style={styles.input}
            value={transactionDate}
            onChangeText={setTransactionDate}
            placeholder="Skriv inn dato"
            placeholderTextColor={colors.primary}
          />

          <Text style={styles.title}>Note:</Text>
          <TextInput
            style={styles.input}
            value={note}
            onChangeText={setNote}
            placeholder="Skriv inn notat (valgfritt)"
            placeholderTextColor={colors.primary}
          />

          <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
            <Text style={styles.btnText}>Registrer Transaksjon</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main:{
    backgroundColor:colors.white
  },
  container:{
  backgroundColor:colors.white,
  marginTop:20,
  justifyContent: 'flex-start',
  paddingTop: 40, 
  paddingHorizontal: 24,
  },
  form:{
    padding:40,  
  },
  title:{fontSize:16,
    fontWeight: 'bold',
    color:colors.primary
  },
  input: {
    height: 48,
    borderColor: '#ccc',
    backgroundColor:colors.textLighter,
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 8,
    color:colors.primary
    //paddingVertical: 20
  },
  btn:{
    backgroundColor:colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  btnText:{
    color:colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default TransactionForm;
