import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';

import HomeScreen from './HomeScreen';
import SearchScreen from './SearchScreen';
import AddPgScreen from './AddPgScreen';
import ProfileScreen from './ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainApp() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          // Icons for each tab
          if (route.name === 'Home') return <Ionicons name="home" size={size} color={color} />;
          if (route.name === 'Search') return <Ionicons name="search" size={size} color={color} />;
          if (route.name === 'Add PG') return <MaterialIcons name="add-box" size={size} color={color} />;
          if (route.name === 'Profile') return <FontAwesome name="user-circle" size={size} color={color} />;
        },
        tabBarActiveTintColor: '#4e9fd9ff', // active icon color (yellow)
        tabBarInactiveTintColor: 'gray',   // inactive icon color
        tabBarStyle: { backgroundColor: '#262121ff' }, // tab bar background
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Add PG" component={AddPgScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
