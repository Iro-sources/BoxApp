import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { scale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../assets/constants/theme';

const Title = ({ style }) => {
  return (
    <SafeAreaView>
      <View style={styles.row}>
        <Text style={[styles.title, style]}>BØX</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  title: {
    width: 280,
    fontFamily: 'Inter',
    fontWeight: '800',
    fontSize: 60,
    lineHeight: 68, // 👈 helps show full text height
    textAlign: 'center',
    letterSpacing: 3,
    color: colors.titleColor,
    paddingBottom: 10, // 👈 optional boost
  }
  
});

export default Title;
