import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { scale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../assets/constants/theme';

const Title = ({ text, style }: { text: string; style?: any }) => {
  return (
    <SafeAreaView style={style}>
      <View style={styles.row}>
        <Text style={styles.title}>BØX</Text>
      </View>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({

  title: {
    width: 120,
    fontFamily: 'Inter',
    fontWeight: '800',
    fontSize: 50,
    textAlign: 'center',
    letterSpacing: 3,
    color: colors.titleColor,
    marginTop:5,
    paddingBottom:4, 
  }
  
});

export default Title;
