import React, { useContext } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import * as Icons from "phosphor-react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { AuthContext } from "../context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { verticalScale } from "react-native-size-matters";
import { colors, spacingX, spacingY, radius } from "../assets/constants/theme";
import Typo from "../components/Typo";
import ScreenWrapper from "../components/ScreenWrapper";
import BackButton from "../components/BackButton";

const Profile = () => {
  const { user, setUser, logoutUser } = useContext(AuthContext); // Access logoutUser from context
  const navigation = useNavigation();

  const accountOptions = [
    {
      title: "Edit Profile",
      icon: <Icons.User size={verticalScale(26)} color={colors.white} weight="fill" />,
      routeName: "ProfileModal", 
      bgColor: "#6366f1",
    },
    {
      title: "Settings",
      icon: <Icons.GearSix size={verticalScale(26)} color={colors.white} weight="fill" />,
      bgColor: "#059669",
    },
    {
      title: "Privacy Policy",
      icon: <Icons.Lock size={verticalScale(26)} color={colors.white} weight="fill" />,
      bgColor: colors.neutral600,
    },
    {
      title: "Logout",
      icon: <Icons.Power size={verticalScale(26)} color={colors.white} weight="fill" />,
      bgColor: "#e11d48",
    },
  ];

  // Handle the logout action
  const handleLogout = async () => {
    try {
      // Call the logout function from context
      await logoutUser(); // Clears the user data and token

      // Navigate to Login screen
      navigation.navigate("Login");  // Assuming your login screen is named "Login"
    } catch (error) {
      console.error("Logout failed:", error);
      Alert.alert("Logout failed", "Something went wrong. Please try again.");
    }
  };

  const showLogoutAlert = () => {
    Alert.alert("Confirm", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", onPress: handleLogout, style: "destructive" },
    ]);
  };

  const handlePress = (item) => {
    if (item?.title === "Logout") {
      showLogoutAlert();
    } else if (item?.routeName) {
      navigation.navigate(item.routeName); // Navigate to the corresponding screen
    }
  };

  return (
    <ScreenWrapper>
    <BackButton />
      
      <View style={styles.container}>
        <View style={styles.userInfo}>
          <View style={styles.nameContainer}>
            <Typo size={24} fontWeight={"600"} color={"#F9FAFB"}>
              {user?.name || " "}
            </Typo>
            <Typo size={15} color={colors.neutral400}>
              {user?.email}
            </Typo>
          </View>
        </View>

        {/* account options */}
        <View style={styles.accountOptions}>
          {accountOptions.map((item, index) => (
            <Animated.View
              key={index.toString()}
              entering={FadeInDown.delay(index * 50).springify().damping(14)}
              style={styles.listItem}
            >
              <TouchableOpacity
                style={styles.flexRow}
                onPress={() => handlePress(item)}
              >
                <View style={[styles.listIcon, { backgroundColor: item?.bgColor }]}>
                  {item.icon}
                </View>
                <Typo size={16} style={{ flex: 1 }} fontWeight={"500"}>
                  {item.title}
                </Typo>
                <Icons.CaretRight size={verticalScale(20)} weight="bold" color={colors.white} />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacingX._20,
  },
  userInfo: {
    marginTop: verticalScale(30),
    alignItems: "center",
    gap: spacingY._15,
  },
  nameContainer: {
    gap: verticalScale(4),
    alignItems: "center",
  },
  listIcon: {
    height: verticalScale(44),
    width: verticalScale(44),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius._15,
  },
  listItem: {
    marginBottom: verticalScale(17),
  },
  accountOptions: {
    marginTop: spacingY._35,
  },
  flexRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacingX._10,
  },
});
