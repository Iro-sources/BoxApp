import React, { useState } from 'react';
import { Modal, View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { colors } from '../assets/constants/theme';

type WalletModalProps = {
  visible: boolean;
  onClose: () => void;
  onCreateWallet: (walletName: string, amount: number) => void;
};

const ModalAccount: React.FC<WalletModalProps> = ({
  visible,
  onClose,
  onCreateWallet,
}) => {
  const [walletName, setWalletName] = useState('');
  const [walletAmount, setWalletAmount] = useState('');
  const [error, setError] = useState('');

  const handleCreate = () => {
    setError('');
    if (!walletName.trim() || !walletAmount.trim()) {
      setError('Please fill in both fields.');
      return;
    }

    const parsedAmount = parseFloat(walletAmount);
    if (isNaN(parsedAmount)) {
      setError('Please enter a valid amount.');
      return;
    }

   onCreateWallet(walletName, parseFloat(walletAmount));
    setWalletName('');
    setWalletAmount('');
    onClose(); // Close the modal after creation
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Opprett Ny Konto</Text>
          
          <Text style={styles.inputLabel}>Konto Navn:</Text>
          <TextInput
            placeholder="Skriv kontonavn"
            placeholderTextColor={colors.primary}
            value={walletName}
            onChangeText={setWalletName}
            style={styles.input}
          />
          
          <Text style={styles.inputLabel}>Beløp:</Text>
          <TextInput
            placeholder="Skriv beløp"
            placeholderTextColor={colors.primary}
            value={walletAmount}
            onChangeText={setWalletAmount}
            keyboardType="numeric"
            style={styles.input}
          />
          
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <View style={styles.buttonContainer}>
            <Button onPress={onClose} title="Lukk" />
            <Button onPress={handleCreate} title="Opprett" />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,

    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 20,
    width: 300,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color:colors.primary,
    marginBottom: 10,
    textAlign: 'center', // Centered title
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color:colors.primary,
    marginBottom: 5, 
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor:colors.textLighter,
    color:colors.primary,
    fontSize:16,
    borderRadius: 12,
    padding: 10,
 
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
});

export default ModalAccount;

