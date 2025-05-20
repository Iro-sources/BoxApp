import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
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

      // ✅ Transform API data to match your Wallet interface
      const formattedWallets: Wallet[] = response.data.wallets?.map((wallet: any) => ({
        id: wallet.walletId,
        name: wallet.walletName,
        amount: wallet.balance != null && !isNaN(wallet.balance) ? Number(wallet.balance) : 0,
      })) || [];

      setWallets(formattedWallets);
    } catch (error) {
      console.error('Error fetching wallets:', error);
    }
  };

  useEffect(() => {
    fetchWallets();
  }, []);

  const dropdownItems = wallets.map((wallet) => ({
    label: wallet.name,
    value: wallet.id.toString(),
  }));

  const handleDropdownChange = (value: string) => {
    const wallet = wallets.find((w) => w.id.toString() === value);
    setSelectedWallet(wallet || null);
  };

  return (
    <View>
      <DropdownComponent
        data={dropdownItems}
        value={selectedWallet?.id?.toString() || ''}
        setValue={handleDropdownChange}
      />
    </View>
  );
};

export default WalletDropDown;
