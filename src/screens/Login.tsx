import { Alert, Image, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useContext, useState } from 'react';
import PrimaryButton from '../components/primaryButton';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../context/AuthContext';
import CommonHeader from '../components/CommonHeader';
import { API_URL } from '../config';

const Login = () => {
    const {loginUser} = useContext(AuthContext); 
    const navigation = useNavigation();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const handleLogin = async (): Promise<void> => {
        try {
            console.log('Logging in with:', email, password);

            const userData = { email, password };

            const res = await axios.post(`${API_URL}/api/login`, userData);

            console.log('Response Data:', res.data);

            if (res.data.token) {
                Alert.alert('Logged In Successfully');

                await AsyncStorage.setItem('token', res.data.token);
                await AsyncStorage.setItem('userId', res.data.userId.toString());
                await AsyncStorage.setItem('isLoggedIn', JSON.stringify(true));

                loginUser({
                    userId: res.data.userId,
                    token: res.data.token,
                    email: email,
                });
                navigation.navigate('Drawer'); 
            } else {
                Alert.alert('Login Failed', res.data.message || 'Invalid credentials');
            }
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                console.error('Login Error:', error.response.data);
                Alert.alert('Login failed', error.response.data.message || 'Invalid credentials');
            } else {
                console.error('Login Error:', error);
                Alert.alert('Login failed', 'Something went wrong. Please try again.');
            }
        }
    };

    return (
        <SafeAreaView style={styles.main}>
            <CommonHeader title='Login' />

            <Image
                source={require("../assets/images/logo.png")}
                style={styles.logo}
            />
            <TextInput
                placeholder='E-post'
                style={styles.input}
                value={email}
                onChangeText={(txt: string) => setEmail(txt)}
            />
            <TextInput
                placeholder='Password'
                style={styles.input}
                value={password}
                secureTextEntry={true}
                onChangeText={(txt: string) => setPassword(txt)}
            />

            <PrimaryButton
                title='Login'
                onPress={() => handleLogin()}/>

            <Text style={styles.btnTxt}>Don't have an account? <Text style={styles.btn}
                onPress={() => navigation.navigate("Register")}>Register</Text>
            </Text>
        </SafeAreaView>
    )
}

export default Login

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: "#0E696F"
    },
    logo: {
        width: 150,
        height: 150,
        marginVertical: 50,
        alignSelf: 'center',
        borderRadius: 100
    },
    input: {
        width: '90%',
        height: 50,
        fontSize: 16,
    
        borderWidth: 1,
        alignSelf: 'center',
        paddingHorizontal: 10,
        backgroundColor: "#F4B63F",
        marginBottom: 15
    },
    btnTxt: {
        fontSize: 16,
        fontWeight: "600",
        color: "#000000",
        alignSelf: 'center',
        marginTop: 20
    },
    btn: {
        color: "#000000",
        fontSize: 16,
        fontWeight: "600"
    }
})
