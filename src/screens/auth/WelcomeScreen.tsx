import { View, StyleSheet, TouchableOpacity, Image, StatusBar, Text } from "react-native";
import React from "react";
import ScreenWrapper from "../../components/ScreenWrapper";
import { colors, spacingX, spacingY } from "../../assets/constants/theme";
import Typo from "../../components/Typo";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import Title from "../../components/Title";
import VerticalLine from "../../components/VerticalLine";
import { LinearGradient } from "react-native-svg";


const WelcomePage = () => {
  const navigation = useNavigation();

  return (
    <ScreenWrapper>
      <View style={styles.container}>

<View> 
      {/* Figma Positioned Image */}
<Image
  source={require("../../assets/images/savings.png")}
  style={styles.positionedImage}
  resizeMode="contain"
/>
</View>

<View style={styles.infoBlock}>

  <Typo fontWeight="500" size={16} color={colors.titleColor}>
    Welcome To
  </Typo>
 <Title style={styles.flowTitle}/>


 <View style={{marginTop:50}}>   
  <Text style={styles.headline}>
    Where You can{"\n"}
    <Text style={styles.headlineBlue}>Track Your Finances,</Text>{"\n"}
    & Level Up Your Wealth!
  </Text>

  <Text style={styles.paragraph}>
    Manage your income, expenses, investments, and{"\n"}
    more all in one place with ease and clarity.
  </Text>

        {/* Bottom CTA Button */}
        <View style={{ alignItems: "center", marginTop: 10 }}>     
          <TouchableOpacity style={styles.ctaButton}
          onPress={() => navigation.navigate("Register")}>
             <Typo size={18} color={colors.white} fontWeight="600">
      Get Started
    </Typo>
</TouchableOpacity>
 {/* Gradient Line */}
 <View style={{ flexDirection: 'row', alignItems: 'center', marginTop:5}}>
  
  <View style={styles.solidLine} />
  
  <View style={styles.dot} />
</View>
          </View>
          </View>

          </View>
          
          <View style={styles.footer} />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width:"100%",
    height: 852,
    backgroundColor: "#F9FAFB",
  },

  positionedImage: {
    width: 300,
    height: 241,
    position: "absolute",
    top: 69,
    left: 47,
  },
  infoBlock: {
    width: 356,
    height: 460,
    left:19,
    backgroundColor: colors.white,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 2,
    marginTop: 340,
    paddingTop:15,
    paddingHorizontal: 24,
    alignItems: "flex-start",
  },
  flowTitle: {
  alignItems: "flex-start"
   
  },
  
  headline: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "left",
    color: "#1E3A8A",
  },
  
  headlineBlue: {
    fontWeight: "700",
    fontSize: 26,
    color: "#60A5FA", // Tailwind blue-500 or your Figma color
  },
  
  paragraph: {
    height:60,
    fontWeight: "500",
    fontSize: 16,
    color: "#323232",
    textAlign: "left",
    marginTop: 12,
  
  },
  
  ctaButton: {
    width: 300,
    height: 72,
    borderRadius: 36, // Half of height for pill shape
    backgroundColor: colors.primary,
    justifyContent: "center", // Vertically center content
  alignItems: "center", 
  },
  
  ctaText: {
    height:16,
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    alignItems: "center",
    alignContent: "center"
  }, 
  solidLine: {
    height: 5, // thickness of the line
    width: 43, // length of the line
    backgroundColor: '#040273', // or any color you want
     // slight rounding if desired
    marginTop: 12, // spacing from the button
  },
  dot: {
    width: 5,
    height: 5,
    //borderRadius: 4,
    backgroundColor: '#040273',
    marginTop: 12,
    marginLeft: 5,
  },
  footer:{
    width: "100%",
    height: 12,
    backgroundColor: colors.footerColor,
    position: "absolute",
    bottom: 0,
    left: 0
  },
});

export default WelcomePage;
