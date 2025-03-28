import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { scale } from 'react-native-size-matters';
import { getFontFamily } from '../../assets/bootsplash/fonts/helper'
import { SafeAreaView } from 'react-native-safe-area-context';

const Title = () => {
  return (
    <SafeAreaView> 
    <View style={styles.row}>
      <Text style={styles.title}>BØX</Text>{}
  </View>
  </SafeAreaView>
  );
};
  
export default Title

const styles = StyleSheet.create({
    
     row:{
      flexDirection: 'row',
      justifyContent: 'center',
      paddingBottom: 15
     },
    
  title: {
    fontFamily: 'Inter',
    fontStyle: 'italic',
    fontWeight: '800',
    fontSize: 60,
    textAlign: 'center',
    letterSpacing: 3,
    color: '#3E3939',
    textShadowColor: '',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 4,
  }
});


