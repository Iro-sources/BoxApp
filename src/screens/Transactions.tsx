// imports remain unchanged
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DropdownComponent from '../components/CategoryDropdown';
import { API_URL } from '../config';
import { colors } from '../assets/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeHeader from '../components/HomeHeader';
import WalletDropdown from '../components/WalletDropDown';
import Account from './Account';
import { Transaction, useTransactionContext } from '../context/TransactionContext';

const TransactionForm: React.FC = () => {
  const { addTransaction } = useTransactionContext();
  const navigation = useNavigation();

  const [categories, setCategories] = useState<{ label: string; value: string }[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [subCategories, setSubCategories] = useState<{ label: string; value: string }[]>([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [selectedWallet, setSelectedWallet] = useState<Account | null>(null);
  const [amount, setAmount] = useState('');
  const [transactionDate, setTransactionDate] = useState('');
  const [note, setNote] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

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
    fetchAllTransactions();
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

  const fetchAllTransactions = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get(`${API_URL}/api/transactions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTransactions(res.data);
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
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

    if (isNaN(numericAmount) || numericAmount <= 0) {
      Alert.alert('Feil', 'Beløpet må være et gyldig tall.');
      return;
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(transactionDate)) {
      Alert.alert('Feil', 'Datoen må være i formatet YYYY-MM-DD.');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) throw new Error('No token found');

      if (editingId !== null) {
        // Update existing transaction
        await axios.put(
          `${API_URL}/api/transactions/${editingId}`,
          {
            account_id: selectedWallet.id,
            categoryId: selectedCategoryId,
            subcategory_id: selectedSubCategory,
            amount: numericAmount,
            transaction_date: transactionDate,
            note,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Alert.alert('Oppdatert', 'Transaksjonen er oppdatert!');
      } else {
        // Create new transaction
        await axios.post(
          `${API_URL}/api/transactions`,
          {
            account_id: selectedWallet.id,
            categoryId: selectedCategoryId,
            subcategory_id: selectedSubCategory,
            amount: numericAmount,
            transaction_date: transactionDate,
            note,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Alert.alert('Suksess', 'Transaksjonen er registrert!');
      }

      fetchAllTransactions();
      resetForm();
    } catch (error) {
      Alert.alert('Feil', 'Kunne ikke registrere/oppdatere transaksjonen.');
      console.error(error);
    }
  };

  const resetForm = () => {
    setSelectedCategoryId('');
    setSelectedSubCategory('');
    setSelectedWallet(null);
    setAmount('');
    setTransactionDate('');
    setNote('');
    setEditingId(null);
  };

  const handleEdit = (transaction: any) => {
    setSelectedWallet({ id: transaction.account_id, amount: transaction.amount } as Account);
    setSelectedCategoryId(transaction.category_id.toString());
    setSelectedSubCategory(transaction.subcategory_id.toString());
    setAmount(transaction.amount.toString());
    setTransactionDate(transaction.transaction_date.split('T')[0]);
    setNote(transaction.note || '');
    setEditingId(transaction.id);
  };

  const handleDelete = async (id: number) => {
    try {
      const token = await AsyncStorage.getItem('token');
      await axios.delete(`${API_URL}/api/transactions/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      Alert.alert('Slettet', 'Transaksjonen er slettet!');
      fetchAllTransactions();
    } catch (err) {
      Alert.alert('Feil', 'Kunne ikke slette transaksjonen.');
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
            <Text style={styles.btnText}>{editingId ? 'Oppdater Transaksjon' : 'Registrer Transaksjon'}</Text>
          </TouchableOpacity>
        </View>

        {/* List of transactions */}
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.transactionItem}>
              <Text style={styles.transactionText}>💰 {item.amount} | 🗓️ {item.transaction_date.split('T')[0]}</Text>
              <View style={styles.actionButtons}>
                <Button title="✏️" onPress={() => handleEdit(item)} />
                <Button title="🗑️" color="red" onPress={() => handleDelete(item.id)} />
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    backgroundColor: colors.white,
    flex: 1
  },
  container: {
    backgroundColor: colors.white,
    marginTop: 20,
    paddingTop: 10,
    paddingHorizontal: 24,
  },
  form: {
    paddingBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  input: {
    height: 48,
    borderColor: '#ccc',
    backgroundColor: colors.textLighter,
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 8,
    color: colors.primary,
  },
  btn: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  btnText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionItem: {
    paddingVertical: 10,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transactionText: {
    fontSize: 14,
    color: colors.primary,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  }
});

export default TransactionForm;
