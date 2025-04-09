import { Alert, Button, Image, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import CommonHeader from '../../components/CommonHeader'
import PrimaryButton from '../../components/primaryButton'
import { useNavigation } from '@react-navigation/native'
import Title from '../../components/Title'
import axios from 'axios'
import { API_URL } from '../../config';
import { colors } from '../../assets/constants/theme'
import ScreenWrapper from '../../components/ScreenWrapper'
import Typo from '../../components/Typo'
import { verticalScale } from 'react-native-size-matters'
import * as Icons from "phosphor-react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';



const Register = () => {
    const navigation = useNavigation();
    const [name, setname] = useState("")
    const [dateOfBirth, setDateOfBirth] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [phoneNumberVerify, setPhoneNumberVerify] = useState(false);
    const [email, setEmail] = useState("")
    const [emailVerify, setEmailVerify] = useState(true);

    const [password, setpassword] = useState("")

    interface UserData {
        fullname: string;
        username: string;
        email: string;
        phone_number: string;
        date_of_birth: string;
        password: string;
    }

    const handleEmail = (txt: string)=>{
        setEmail(txt);
        if(txt.length > 5 || txt.includes("@")){ 
            setEmailVerify(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
            .test(txt));
            };
    };

    const isValidPhoneNumber = (txt: string): void => {
        setPhoneNumber(txt);
            // Check if the phone number is valid
        if (txt.length === 8 && /^[0-9]+$/.test(txt)) {
            setPhoneNumberVerify(true); 
        } else {
            setPhoneNumberVerify(false); 
            }
        };
        
        const handleSubmit = () => {
          const userData: UserData = {
            fullname: name,
            username: name,
            email: email,
            phone_number: phoneNumber,
            date_of_birth: dateOfBirth,
            password: password
          };
        
          axios
            .post(`${API_URL}/api/register`, userData)
            .then(async res => {
              console.log("Registration response:", res.data);
              if (res.data.token) {
                await AsyncStorage.setItem('token', res.data.token);
                console.log("Token saved:", res.data.token);
              } else {
                console.warn("No token received from backend.");
              }
        
              console.log("Registration successful");
              navigation.navigate("Login");
            })
            .catch(e => {
              console.log("Error during registration:", e?.response?.data || e.message);
            });
        };
        
          
        
        return (
            <ScreenWrapper>    
              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
              >
                <SafeAreaView style={styles.main}>
                <View style={{ marginTop: 15}}>
                  <Title style={styles.appTitle} />
                </View>
          <View>
            <View style={styles.card}>
                              <ScrollView
                                contentContainerStyle={{ paddingBottom: 40 }}
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                              >
                <Text style={styles.cardTitle}>Sign-Up</Text> 

                <Text style={styles.inputLabel}>Name</Text>   
                  <TextInput
                  icon={<Icons.At size={verticalScale(26)} color={colors.black} weight="fill" />}
                    placeholder='Fult navn'
                    style={styles.input}
                    value={name}
                    onChangeText={(txt: string) => setname(txt)}
                  />
          
          <View style={styles.fieldWrapper}> 
          <Text style={styles.inputLabel}>Phone number</Text>   
                  <TextInput
                  icon={<Icons.At size={verticalScale(26)} color={colors.black} weight="fill" />}
                  placeholder='MobilNummer'
                  style={styles.input}
                  value={phoneNumber}
                  onChangeText={isValidPhoneNumber}
                  />
                  {!isValidPhoneNumber && phoneNumber.length > 0 && (
                    <Text style={{ color: 'red', marginLeft: 20 }}>
                      Enter a valid phone number
                    </Text>
                  )}
</View>
                <View style={styles.fieldWrapper}>
                <Text style={styles.inputLabel}>Email</Text>   
                  <TextInput
                  icon={<Icons.At size={verticalScale(26)} color={colors.black} weight="fill" />}
                    placeholder='E-post'
                    style={styles.input}
                    value={email}
                    onChangeText={handleEmail}
                  />
                  {email.length > 0 && !emailVerify && (
                    <Text style={{ marginLeft: 20, color: 'red' }}>
                      Enter Proper Email Address
                    </Text>
                  )}
                  </View>

                  <View style={styles.fieldWrapper}>
  <Text style={styles.inputLabel}>Date of Birth</Text>
  <TextInput
    placeholder="YYYY-MM-DD"
    style={styles.input}
    value={dateOfBirth}
    onChangeText={(txt: string) => setDateOfBirth(txt)}
  />
</View>


                  <View style={styles.fieldWrapper}>  
                  <Text style={styles.inputLabel}>Password</Text>
                  <TextInput
                  icon={<Icons.Lock size={verticalScale(26)} color={colors.black}
                  weight="fill" />}
                    placeholder='Passord'
                    style={styles.input}
                    value={password}
                    secureTextEntry={true}
                    onChangeText={(txt: string) => setpassword(txt)}
                  />
                  </View>

                  <View style={{ marginTop: 10 }}>
                      <TouchableOpacity
                        style={styles.registerButton}
                        onPress={handleSubmit}
                      >
                        <Typo style={styles.registerText} size={20} color={colors.white} fontWeight="600">
                          Register
                        </Typo>
                      </TouchableOpacity>
                    </View>
          
                  <Text style={styles.btnTxt}>
                    Already have an account?{' '}
                    <Text
                      style={styles.btn}
                      onPress={() => navigation.navigate("Login")}
                    >
                      Login
                    </Text>
                  </Text>
                  </ScrollView>
                </View>
                  </View>

{/* Footer (under card) */}
              <View style={styles.footer} />

                </SafeAreaView>
              </KeyboardAvoidingView>
            </ScreenWrapper>
          ); 
        }


const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    appTitle: {
        fontSize: 55,
        fontWeight: '800',
        color: '#2F2E41',
      },
      input: {
        width: 319,
        height: 47,
        paddingTop: 10,
        fontSize: 16,
        borderRadius: 8,
        backgroundColor: colors.white,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ccc', // or colors.gray if you have one
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2, // Android shadow
      }
,      
    card:{
        width: '100%',
        height:823,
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
        width:280,
        height:24,
        color: '#2F2E41',
        fontWeight: '500',
        fontSize: 16,
      },
      registerButton: {
        width: 319,
        height: 47,
        borderRadius: 8,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
      },
      registerText:{
        width:89,
        height:30,
       
      },
    btnTxt: {
        fontSize: 16,
        color: "#000000",
        alignSelf: 'center',
        marginTop: 20,
        fontWeight: "600"
    },
    btn: {
        color: "#000000",
        fontSize: 16,
        fontWeight: "600"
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
export default Register;


