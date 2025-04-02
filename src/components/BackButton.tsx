import { StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { colors, radius } from "../assets/constants/theme";
import { CaretLeft } from "phosphor-react-native";
import { verticalScale } from "../utils/styling";
import { BackButtonProps } from "../types";
import { useNavigation } from "@react-navigation/native";
import Feather from "react-native-vector-icons/Feather";

const BackButton = ({ style, iconSize = 26 }: BackButtonProps) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity 
    onPress={() => navigation.goBack()}>
    <Feather style={styles.button}name='arrow-left' size={30} color={'#000'} />
    </TouchableOpacity>


  );
};

export default BackButton;

const styles = StyleSheet.create({
  button: {
    alignSelf: "flex-start",
  },
});
