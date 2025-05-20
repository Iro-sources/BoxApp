import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { API_URL } from '../config'

export type Transaction = {
  id: string
  type: string
  amount: number
  category: string
  date: Date
}

export type Category = {
  id: string
  name: string
  // other fields you need
}

type TransactionContextType = {
  transactions: Transaction[]
  categories: Category[]
  addTransaction: (tx: Transaction) => Promise<void>
  fetchCategories: () => Promise<void>
}

const TransactionContext = createContext<TransactionContextType>({
  transactions: [],
  categories: [],
  addTransaction: async () => {},
  fetchCategories: async () => {},
})

export const useTransactionContext = () => useContext(TransactionContext)

export const TransactionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [categories, setCategories] = useState<Category[]>([])

  const fetchCategories = async () => {
    try {
      const token = await AsyncStorage.getItem('token')
      if (!token) return
      const response = await axios.get(`${API_URL}/api/categories`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setCategories(response.data)
    } catch (error) {
      console.error('Failed to fetch categories', error)
    }
  }

  const addTransaction = async (tx: Transaction) => {
    // Ideally, add transaction via API here and then update transactions list.
    setTransactions(prev => [...prev, tx])

    // After adding, refresh categories:
    await fetchCategories()
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  return (
    <TransactionContext.Provider value={{ transactions, categories, addTransaction, fetchCategories }}>
      {children}
    </TransactionContext.Provider>
  )
}
