import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import Auth from '~/Pages/auth/Auth';
import { InitialTabs } from '~/screens/(Tab)/IntialTab';
import { InitialScreen } from '~/screens/Index';
import { RootStackParamList } from '~/types/Types';

const RootStack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <RootStack.Navigator initialRouteName="Initial">
      <RootStack.Screen
        name="Initial"
        component={InitialScreen}
        options={{
          headerShown: false,
        }}
      />
      <RootStack.Screen
        name="Tabs"
        component={InitialTabs}
        options={{
          headerShown: false,
          animation: 'ios_from_right',
        }}
      />
      <RootStack.Screen
        name="Auth"
        component={Auth}
        options={{
          headerShown: false,
        }}
      />
    </RootStack.Navigator>
  );
};
