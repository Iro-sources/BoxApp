import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
  } from "react-native";
  import React, { useContext } from "react";
  import { useNavigation } from "@react-navigation/native";
  import * as Icons from "phosphor-react-native";
  import Animated, { FadeInDown } from "react-native-reanimated";
  import { API_URL } from "../config";
  import axios from "axios";
  import { AuthContext } from "../context/AuthContext";
  import AsyncStorage from "@react-native-async-storage/async-storage";
  import { verticalScale } from "react-native-size-matters";
  
  // ✅ Custom components and utils — make sure these exist!
  import CommonHeader from "../components/commonHeader";
  import ScreenWrapper from "../components/ScreenWrapper"; // assumed

  import { getProfileImage } from "../utils/getProfileImage"; // assumed
  import { logoutUser } from "../utils/logoutUser"; // assumed
  import { colors, spacingX, spacingY, radius } from "../theme";
  
  const Profile = () => {
    const { user } = useContext(AuthContext);
    const navigation = useNavigation();
  
    const accountOptions = [
      {
        title: "Edit Profile",
        icon: (
          <Icons.User
            size={verticalScale(26)}
            color={colors.white}
            weight="fill"
          />
        ),
        routeName: "ProfileModal", // Replace with actual screen name
        bgColor: "#6366f1",
      },
      {
        title: "Settings",
        icon: (
          <Icons.GearSix
            size={verticalScale(26)}
            color={colors.white}
            weight="fill"
          />
        ),
        bgColor: "#059669",
      },
      {
        title: "Privacy Policy",
        icon: (
          <Icons.Lock
            size={verticalScale(26)}
            color={colors.white}
            weight="fill"
          />
        ),
        bgColor: colors.neutral600,
      },
      {
        title: "Logout",
        icon: (
          <Icons.Power
            size={verticalScale(26)}
            color={colors.white}
            weight="fill"
          />
        ),
        bgColor: "#e11d48",
      },
    ];
  
    const handleLogout = async () => {
      await logoutUser();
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
        navigation.navigate(item.routeName); // React Navigation
      }
    };
  
    return (
      <ScreenWrapper>
        <View style={styles.container}>
          <Header title={"Profile"} />
          <View style={styles.userInfo}>
            {/* avatar */}
            <View>
              <Image
                style={styles.avatar}
                source={getProfileImage(user?.image)}
                resizeMode="cover"
              />
            </View>
  
            {/* name, email */}
            <View style={styles.nameContainer}>
              <Typo size={24} fontWeight={"600"} color={colors.neutral100}>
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
                  <View
                    style={[styles.listIcon, { backgroundColor: item?.bgColor }]}
                  >
                    {item.icon}
                  </View>
                  <Typo size={16} style={{ flex: 1 }} fontWeight={"500"}>
                    {item.title}
                  </Typo>
                  <Icons.CaretRight
                    size={verticalScale(20)}
                    weight="bold"
                    color={colors.white}
                  />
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
    avatar: {
      alignSelf: "center",
      backgroundColor: colors.neutral300,
      height: verticalScale(135),
      width: verticalScale(135),
      borderRadius: 200,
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
  