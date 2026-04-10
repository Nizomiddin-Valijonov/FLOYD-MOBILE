import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { StatusBar, Text, View } from 'react-native';
import { useCustomContext } from '../context/Context';
import { RootStackParamList } from '../types/Types';

export const InitialScreen = ({ navigation }: NativeStackScreenProps<RootStackParamList>) => {
  const { token, isLoadToken } = useCustomContext();
  useEffect(() => {
    if (!isLoadToken) {
      if (!token) {
        navigation.replace('Tabs');
      } else {
        navigation.replace('Auth');
      }
    }
  }, [navigation, token, isLoadToken]);
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      <View className="bg-colorSpecial relative flex-1 justify-center">
        <Text className="text-center text-2xl">Splash screen</Text>
      </View>
    </>
  );
};
 