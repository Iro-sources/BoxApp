import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import DropdownComponent from './CategoryDropdown';
import { API_URL } from '../config';

interface Wallet {
  id: number;
  name: string;
  amount: number;
}

interface WalletDropDownProps {
  selectedWallet: Wallet | null;
  setSelectedWallet: (wallet: Wallet | null) => void;
}

const WalletDropDown = ({ selectedWallet, setSelectedWallet }: WalletDropDownProps) => {
  const [wallets, setWallets] = useState<Wallet[]>([]);

  const fetchWallets = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) return;

      const response = await axios.get(`${API_URL}/api/wallets`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const walletsWithValidAmount = response.data.wallets.map((wallet: any) => ({
        ...wallet,
        amount: wallet.amount != null && !isNaN(wallet.amount) ? Number(wallet.amount) : 0,
      }));

      setWallets(walletsWithValidAmount);
    } catch (error) {
      console.error('Error fetching wallets:', error);
    }
  };

  useEffect(() => {
    fetchWallets();
  }, []);

  const dropdownItems = wallets.map((wallet) => ({
    label: wallet.name,
    value: wallet.id.toString(), // ensure it's a string if that's what your DropdownComponent expects
  }));

  // Set selected wallet when dropdown value changes
  const handleDropdownChange = (value: string) => {
    const wallet = wallets.find((w) => w.id.toString() === value);
    setSelectedWallet(wallet || null);
  };

  return (
    <View>
      <DropdownComponent
        data={dropdownItems}
        value={selectedWallet ? selectedWallet.id.toString() : ''}
        setValue={handleDropdownChange} 
      />
    </View>
  );
};

export default WalletDropDown;
