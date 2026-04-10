import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Home from '~/Pages/home/Home';
import Profile from '~/Pages/auth/Auth';
import Settings from '~/Pages/about/About';
import Icon from 'react-native-vector-icons/Feather'; // Feather ikon kutubxonasi

export const InitialTabs = () => {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarShowLabel: false,
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Profile') {
            iconName = 'user';
          } else if (route.name === 'Settings') {
            iconName = 'settings';
          }

          return <Icon name={iconName} size={size} color={focused ? '#EB0237' : 'gray'} />;
        },
      })}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Profile" component={Profile} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
};

// 🎨 Custom Style
const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#1a1a1a', // Orqa fon rangi
    borderTopWidth: 0, // Yuqori border yo‘q qilish
    height: 60, // Balantligi
    paddingBottom: 10, // Pastki padding
    paddingTop: 10, // Pastki padding
  },
});

export default InitialTabs;
