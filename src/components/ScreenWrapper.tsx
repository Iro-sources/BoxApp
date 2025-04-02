import { Dimensions, Platform, StatusBar, StyleSheet, Text, View } from "react-native";
import React from "react";
import { colors } from "../assets/constants/theme";
import { ScreenWrapperProps } from "../types";


const { height } = Dimensions.get("window");

const ScreenWrapper = ({ style, children }: ScreenWrapperProps) => {
  let paddingTop = Platform.OS === "ios" ? height * 0.06 : 50;
  return (
    <View
      style={[
        { flex: 1, backgroundColor: colors.white },
        style,
      ]}
    >
      
      {children}
    </View>
  );
};

export default ScreenWrapper;
