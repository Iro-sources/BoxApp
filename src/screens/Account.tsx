import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_URL } from '../config';
import { colors } from '../assets/constants/theme';
import HomeHeader from '../components/HomeHeader';
import ModalAccount from '../components/ModalAccount';
import { useFocusEffect } from '@react-navigation/native';

interface Account {
  id: number;
  name: string;
  amount: number;
}

const Account: React.FC = () => {
  const [wallets, setWallets] = useState<Account[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

const fetchWallets = async () => {
  try {
    const token = await AsyncStorage.getItem('token');
    if (!token) return;

    const response = await axios.get(`${API_URL}/api/wallets`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const { wallets } = response.data;

    // Log the first wallet in the list to inspect the full structure
    console.log("Fetched wallets:", wallets); // ✅ Debug

   const walletsWithValidAmount = wallets.map((wallet: any) => ({
  ...wallet,
  amount: wallet.amount != null && !isNaN(wallet.amount) ? Number(wallet.amount) : 0,
}));

    setWallets(walletsWithValidAmount);
  } catch (error) {
    console.error('Error fetching wallets:', error);
  }
};

const handleCreateWallet = async (name: string, amount: number) => {
  console.log('handleCreateWallet called with:', name, amount); // Debug log

  
  const formattedAmount = !isNaN(amount) ? amount.toFixed(2) : '0.00'; // Format only if valid

  try {
    const token = await AsyncStorage.getItem('token');
    if (!token) return;

    await axios.post(
      `${API_URL}/api/wallets`,
      { name, amount: formattedAmount },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    Alert.alert('Alt klart!', 'Lommeboken din er klar til bruk! 🎉');
    await fetchWallets(); 
    setModalVisible(false); 
  } catch (error: any) {
    console.error('Error creating wallet:', error?.response?.data || error.message);
    Alert.alert('Oops!', 'Lommeboken kunne ikke opprettes 😕 Prøv igjen');
  }
};

useFocusEffect(
  React.useCallback(() => {
    console.log('Fetching wallets on screen focus'); // Debug log
    fetchWallets();
  }, [])
);


  return (
    <View style={styles.main}>
      <HomeHeader />
      <View style={styles.container}>
        <Text style={styles.title}>Mine Kontoer</Text>

     {wallets.length === 0 && !modalVisible ? (
  <Text style={styles.emptyText}>Du har ingen kontoer</Text>
) : (
  <FlatList
    data={wallets}
    keyExtractor={(item) => item.id.toString()}
    renderItem={({ item }) => (
      <View style={styles.walletCard}>
        <Text style={styles.walletName}>{item.name}</Text>
       <Text style={styles.walletBalance}>
  {item.amount != null && !isNaN(Number(item.amount))
    ? new Intl.NumberFormat('nb-NO', {
        style: 'currency',
        currency: 'NOK',
      }).format(Number(item.amount))
    : 'kr 0,00'}
</Text>
      </View>
    )}
  />
)}


        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            console.log('Add Wallet button pressed'); // Debug log
            setModalVisible(true);
          }}
        >
          <Text style={styles.addButtonText}>+ Legg Til Konto</Text>
        </TouchableOpacity>

        <ModalAccount
          visible={modalVisible}
          onClose={() => {
            console.log('Modal closed'); // Debug 
            setModalVisible(false);
          }}
          onCreateWallet={(name, amount) => {
            console.log('onCreateWallet prop called with:', name, amount); 
            handleCreateWallet(name, amount);
            setModalVisible(false);
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: colors.primary,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.primary,
    marginTop: 30,
  },
  walletCard: {
    backgroundColor: colors.textLighter,
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 3,
  },
  walletName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  walletBalance: {
  fontSize: 14,
  marginTop: 20, 
  color: colors.primary,
},

  addButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Account;
