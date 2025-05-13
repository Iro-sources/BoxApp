import React from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Text,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import ScreenWrapper from "../../components/ScreenWrapper";
import { colors } from "../../assets/constants/theme";
import Typo from "../../components/Typo";
import Title from "../../components/Title";

const WelcomePage = (): JSX.Element => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScreenWrapper>
        <View style={styles.container}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <Image
              source={require("../../assets/images/LogoUpdated_01.png")}
              style={styles.positionedImage}
              resizeMode="contain"
            />

            <View style={styles.infoBlock}>
              <Typo fontWeight="500" size={16} color={colors.titleColor}>
                Velkommen til
              </Typo>

              <Title style={{ alignSelf: "flex-start" }} text="" />

              <View style={{ marginTop: 45 }}>
                <Text style={styles.headline}>
                  Din smarte økonomipartner {"\n"}
                  <Text style={styles.headlineBlue}>
                    Få full kontroll over pengene dine!
                  </Text>
                </Text>

                <Text style={styles.paragraph}>
                  Bygg rikdom – og nå målene dine.{"\n"}
                  Alt samlet i én enkel og vakker app.
                </Text>

                <View style={{ alignItems: "center", marginTop: 10 }}>
                  <TouchableOpacity
                    style={styles.ctaButton}
                    onPress={() => navigation.navigate("Register" as never)}
                  >
                    <Typo size={18} color={colors.white} fontWeight="600">
                      Kom i gang
                    </Typo>
                  </TouchableOpacity>

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 5,
                    }}
                  >
                    <View style={styles.solidLine} />
                    <View style={styles.dot} />
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer} />
        </View>
      </ScreenWrapper>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollContent: {
    paddingBottom: 24,
  },
  positionedImage: {
    width: 300,
    height: 241,
    alignSelf: "center",
    marginTop: 25,
  },
  infoBlock: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginHorizontal: 24,
    marginTop: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    alignItems: "flex-start",
  },
  headline: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1E3A8A",
    textAlign: "left",
  },
  headlineBlue: {
    fontSize: 26,
    fontWeight: "700",
    color: "#60A5FA",
  },
  paragraph: {
    fontWeight: "500",
    fontSize: 16,
    color: "#323232",
    marginTop: 8,
    textAlign: "left",
  },
  ctaButton: {
    width: 300,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  solidLine: {
    height: 5,
    width: 43,
    backgroundColor: "#040273",
    marginTop: 12,
  },
  dot: {
    width: 5,
    height: 5,
    backgroundColor: "#040273",
    marginTop: 12,
    marginLeft: 5,
  },
  footer: {
    height: 12,
    backgroundColor: colors.footerColor,
    width: "100%",
  },
});

export default WelcomePage;
