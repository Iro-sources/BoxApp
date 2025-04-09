import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import HomeHeader from '../components/HomeHeader';
import ScreenWrapper from "../components/ScreenWrapper";
import Typo from "../components/Typo";
import { verticalScale } from "../utils/styling";
import { colors, radius, spacingX, spacingY } from "../assets/constants/theme";
import * as Icons from "phosphor-react-native";

// Static data for the user and wallets
const user = {
  uid: "user123",
  name: "John Doe",
  email: "johndoe@example.com",
};

const wallets = [
  { amount: 200 },
  { amount: 150 },
  { amount: 300 },
];

const Budget = () => {
  const getTotalBalance = () =>
    wallets.reduce((total, item) => {
      total = total + (item?.amount || 0);
      return total;
    }, 0);

  return (
    <ScreenWrapper style={{ backgroundColor: colors.black }}>
      <HomeHeader />
      <View style={styles.container}>
        {/* balance view */}
        <View style={styles.balanceView}>
          <View style={{ alignItems: "center" }}>
            <Typo size={45} fontWeight={"500"}>
              ${getTotalBalance()?.toFixed(2)}
            </Typo>
            <Typo size={16} color={colors.neutral300}>
              Total balance
            </Typo>
          </View>
        </View>

        {/* wallets */}
        <View style={styles.wallets}>
          {/* header */}
          <View style={styles.flexRow}>
            <Typo size={20} fontWeight={"500"}>
            mine kontoer
            </Typo>
            <TouchableOpacity onPress={() => console.log("Open Wallet Modal")}>
              <Icons.PlusCircle
                weight="fill"
                color={colors.primary}
                size={verticalScale(33)}
              />
            </TouchableOpacity>
          </View>

          {/* wallets data */}
          <View style={styles.listStyle}>
            {wallets.map((wallet, index) => (
              <View key={index} style={styles.walletItem}>
                <Typo size={16} fontWeight={"400"}>
                  konto {index + 1}: ${wallet.amount}
                </Typo>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default Budget;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  balanceView: {
    height: verticalScale(160),
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
  },
  flexRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacingY._10,
  },
  wallets: {
    flex: 1,
    backgroundColor: colors.black,
    borderTopRightRadius: radius._30,
    borderTopLeftRadius: radius._30,
    padding: spacingX._20,
    paddingTop: spacingX._25,
  },
  listStyle: {
    paddingVertical: spacingY._25,
    paddingTop: spacingY._15,
  },
  walletItem: {
    marginBottom: spacingY._15,
  },
});
