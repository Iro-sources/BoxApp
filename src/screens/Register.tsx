import { Alert, Button, Image, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import CommonHeader from '../components/CommonHeader'
import PrimaryButton from '../components/primaryButton'
import { useNavigation } from '@react-navigation/native'
import Title from '../components/title'
import axios from 'axios'
import { API_URL } from '../config'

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
                .then(res => {
                    console.log(res.data);  
                    console.log("Registration successful");
                    navigation.navigate("Login");
                })
                .catch(e => {
                    console.log("Error during registration:", e);  
                });
        };
        

    return (
        <SafeAreaView style={styles.main}>
            <CommonHeader title='Register' showLeftButton={false} />

            <Image
                source={require("../assets/images/logo.png")}
                style={styles.logo}
        />
                    <Title/>

<TextInput
                placeholder='Fult navn'
                style={styles.input}
                value={name}
                onChangeText={(txt: string) => setname(txt)}
            />

<TextInput
                placeholder='MobilNummer'
                style={styles.input}
                value={phoneNumber}
                onChangeText={(isValidPhoneNumber)}
            
            />
              {!isValidPhoneNumber && phoneNumber.length > 0 &&
            (<Text style={{color: 'red', marginLeft:20}}> Enter a valid phone number</Text>) }


            <TextInput
                placeholder='E-post'
                style={styles.input}
                value={email}
                onChangeText={(handleEmail)}
            />
            {/* {email.length > 0 && !emailVerify && (
                <Feather name="check-circle" color="green" size={20}/>
            )} */}
{email.length > 0 && !emailVerify && (
                <Text style={{
                    marginLeft: 20,
                    color: 'red',
                }}> Enter  Proper Email Address</Text>
            )}

            <TextInput
                placeholder='Passord'
                style={styles.input}
                value={password}
                secureTextEntry={true}
                onChangeText={(txt: string) => setpassword(txt)}
            />

            <PrimaryButton
                title='Register'
                onPress={() => handleSubmit()}
            />

            <Text style={styles.btnTxt}>Already have an account? <Text style={styles.btn}
                onPress={() => navigation.navigate("Login")}
            >Login</Text></Text>

        </SafeAreaView>
    )
}



const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: "#0E696F"
    },
    logo: {
        width: 116,
        height: 106,
        marginVertical: 20,
        alignSelf: 'center',
        borderWidth: 4,
        borderColor: '#FFBB01',
        borderRadius: 53, // half of width/height for perfect circle if width = height
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5, // for Android shadow
        overflow: 'hidden',
    },
    input: {
        width: '90%',
        height: 50,
        paddingTop: 10,
        fontSize: 16,
        borderWidth: 1,
        alignSelf: 'center',
        paddingHorizontal: 10,
        backgroundColor: "#F4B63F",
        marginBottom: 15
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
    }
});

export default Register;



