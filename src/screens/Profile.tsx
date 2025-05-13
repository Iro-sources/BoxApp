import React, { useContext, useEffect, useState } from "react";
import {
  Alert,
  Image,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import * as Icons from "phosphor-react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { AuthContext } from "../context/AuthContext";
import { launchImageLibrary } from "react-native-image-picker";
import { verticalScale } from "react-native-size-matters";
import { colors, spacingX, spacingY, radius } from "../assets/constants/theme";
import Typo from "../components/Typo";
import ScreenWrapper from "../components/ScreenWrapper";
import BackButton from "../components/BackButton";
import axios from "axios";
import { API_URL } from "../config";

const Profile = () => {
  const { user, setUser, logoutUser } = useContext(AuthContext); // Use setUser here
  const navigation = useNavigation();
  const [imageUri, setImageUri] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/profile`, {
          headers: { Authorization: `Bearer ${user?.token}` },
        });
        console.log("Fetched user data:", response.data); 
        setUser((prevUser) => ({
          ...prevUser,
          name: response.data.fullname, 
          email: response.data.email,
        }));
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
      }
    };

    if (!user?.name || !user?.email) {
      fetchUserProfile();
    }
  }, [user?.token, setUser]); 

  const accountOptions = [
    {
      title: "Edit Profile",
      icon: <Icons.User size={verticalScale(26)} color={colors.white} weight="fill" />,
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

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigation.navigate("Login");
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

  const handlePress = (item: any) => {
    if (item?.title === "Logout") {
      showLogoutAlert();
    } else if (item?.routeName) {
      navigation.navigate(item.routeName);
    }
  };

  const requestGalleryPermission = async () => {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES || PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        {
          title: "Gallery Permission",
          message: "App needs access to your photo gallery",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestGalleryPermission();
    if (!hasPermission) {
      Alert.alert("Permission denied", "Cannot access photo library.");
      return;
    }

    launchImageLibrary(
      {
        mediaType: "photo",
        quality: 0.8,
        includeBase64: false,
      },
      (response) => {
        if (response.didCancel) {
          console.log("User cancelled image picker");
        } else if (response.errorCode) {
          console.log("ImagePicker Error: ", response.errorMessage);
          Alert.alert("Error", "Something went wrong while picking the image.");
        } else {
          const uri = response.assets?.[0]?.uri;
          if (uri) {
            setImageUri(uri);
          }
        }
      }
    );
  };

  return (
    <ScreenWrapper>
      <BackButton />

      <View style={styles.container}>
        <View style={styles.userInfo}>
          <TouchableOpacity onPress={pickImage}>
            <Image
              source={imageUri ? { uri: imageUri } : require("../assets/avatars/avatar_1.png")}
              style={styles.profileImage}
            />
          </TouchableOpacity>

          <View style={styles.nameContainer}>
            <Typo size={24} fontWeight={"600"} color={"#F9FA"}>
              {user?.name || "Your Name"}
            </Typo>
            <Typo size={15} color={colors.neutral400}>
              {user?.email || "your@email.com"}
            </Typo>
          </View>
        </View>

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
  profileImage: {
    width: verticalScale(90),
    height: verticalScale(90),
    borderRadius: verticalScale(45),
    borderWidth: 2,
    borderColor: colors.neutral400,
  },
});
