import { Alert, Image, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useContext, useState } from 'react';
import PrimaryButton from '../../components/primaryButton';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../../context/AuthContext';
import CommonHeader from '../../components/CommonHeader';
import { API_URL } from '../../config';
import ScreenWrapper from '../../components/ScreenWrapper';
import { verticalScale } from 'react-native-size-matters';
import { colors, spacingX, spacingY } from '../../assets/constants/theme';
import Typo from '../../components/Typo';
import Input from '../../components/Input';
import * as Icons from "phosphor-react-native";
import Title from '../../components/Title';
import BackButton from '../../components/BackButton';
import Feather from 'react-native-vector-icons/Feather';


const Login = () => {
    const {loginUser} = useContext(AuthContext); 
    const navigation = useNavigation();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>
    ('');
    //const [rememberMe, setRememberMe] = useState('');
    const [isLoading, setisLoading] = useState(false);

    const handleLogin = async (): Promise<void> => {
        if (!email || !password) {
          Alert.alert("Warning", "Please enter both email and password");
          return;
        }
      
        try {
          setisLoading(true);
          console.log('Logging in with:', email, password);
      
          const res = await axios.post(`${API_URL}/api/login`, { email, password });
          console.log('Response Data:', res.data);
      
          if (res.data.token) {
            Alert.alert('Logged In Successfully');
      
            await AsyncStorage.setItem('token', res.data.token);
            await AsyncStorage.setItem('userId', res.data.userId.toString());
            await AsyncStorage.setItem('isLoggedIn', JSON.stringify(true));
      
            loginUser({
              userId: res.data.userId,
              token: res.data.token,
              email,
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
        } finally {
          setisLoading(false); 
        }
        
      };     

      return (
        <ScreenWrapper>
          <BackButton />
    
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
          >
            <View style={{ flex: 1 }}>
              {/* Top content */}
              <View style={styles.main}>
                <Image
                  source={require('../../assets/images/LogoUpdated_01.png')}
                  style={styles.topImage}
                  resizeMode="contain"
                />
                <View style={{ marginBottom: 20 }}>
                  <Title style={styles.appTitle} />
                </View>
              </View>
    
              {/* Bottom Card (floating) */}
              <View>
                <View style={styles.card}>
                  <ScrollView
                    contentContainerStyle={{ paddingBottom: 40 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                  >
                    <Text style={styles.cardTitle}>Login</Text>
    
                    
                      <Text style={styles.inputLabel}>E-post</Text>
                      <View style={styles.inputContainer}>
  <Icons.User size={verticalScale(26)} color={colors.black} weight="fill" />
  <TextInput
    style={styles.textInput}
    placeholder="Enter your email"
    value={email}
    onChangeText={(txt: string) => setEmail(txt)}
  />
</View>

    
                  
                      <Text style={styles.inputLabel}>Passord</Text>
                      <View style={styles.inputContainer}>
  <Icons.Lock size={verticalScale(26)} color={colors.black} weight="fill" />
  <TextInput
    style={styles.textInput}
    placeholder="Enter your password"
    secureTextEntry
    onChangeText={(txt: string) => setPassword(txt)}
  />
</View>
    
                    {/* Login Button */}
                    <View style={{ alignItems: 'center', marginTop: 10}}>
                      <TouchableOpacity
                        style={styles.loginButton}
                        onPress={handleLogin}>

                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                        <Typo style={styles.loginText} size={20} color={colors.white} fontWeight="600">
                          Login 
                        </Typo>
                       
                      <Feather name='arrow-right' size={30} color={colors.white} />
                      </View>
                      </TouchableOpacity>
                    </View>
    
                    {/* Line and Dot */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <View style={styles.dot} />
                    <View style={styles.solidLine} />

                    

                      
                    </View>
    
                    {/* Register Text */}
                    <Text style={styles.registerText}>
                    Har du ikke en konto?{' '}
                      <Text
                        style={styles.registerLink}
                        onPress={() => navigation.navigate('Register')}
                      >
                        Sign Up Here!
                      </Text>
                    </Text>
                  </ScrollView>
                </View>
              </View>
    
              {/* Footer (under card) */}
              <View style={styles.footer} />
            </View>
          </KeyboardAvoidingView>
        </ScreenWrapper>
      );
    }
export default Login
const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    width: "100%",
    backgroundColor: '#F9FAFB',
    paddingVertical: 30,
  },
  main: {
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: "#F9FAFB"
  },
  topImage: {
    width: 198,
    height: 159,
  },
  appTitle: {
    fontSize: 55,
    fontWeight: '800',
    color: '#2F2E41',
    marginBottom: 5,
  },
  card: {
    width: '100%',
    height:656,
    backgroundColor: colors.white,
    borderRadius: 25,
    paddingHorizontal: 24,
    paddingVertical: 20,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 15,
    color: colors.primary,
  },
  fieldWrapper: {
    marginBottom: 15,
  },
  inputLabel: {
    color: '#2F2E41',
    fontWeight: '500',
    fontSize: 16,
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 16,
  },
  
  textInput: {
    flex: 1,
    marginLeft: 10,
    height: verticalScale(40),
    fontSize: 16,
    color: colors.black,
  },
  
  loginButton: {
    width: 319,
    height: 47,
    borderRadius: 8,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText:{
    width: 107,
    height:30,
    letterSpacing:2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 5,
    height: 5,
    backgroundColor: '#040273',
    marginTop: 12,
    marginRight: 5,
  },
  solidLine: {
    height: 5,
    width: 43,
    backgroundColor: '#040273',
    marginTop: 12,
  },
  registerText: {
    textAlign: 'center',
    color: colors.black,
    fontSize: 16,
    fontWeight: "600",
    marginTop: 20,
  },
  registerLink: {
    color: colors.primary,
    fontWeight: '600',
  },
  footer: {
    width: '100%',
    height: 12,
    backgroundColor: colors.footerColor,
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
});
