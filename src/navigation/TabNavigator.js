import React from 'react';
import { View, TouchableOpacity, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, ShoppingCart, User, Heart } from 'lucide-react-native';
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({ children, onPress }) => (
  <TouchableOpacity
    activeOpacity={0.7}
    style={{
      top: -25, // Adjusted for better floating look
      justifyContent: 'center',
      alignItems: 'center',
      ...Platform.select({
        ios: {
          shadowColor: '#16a34a',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.4,
          shadowRadius: 10,
        },
        android: {
          elevation: 10,
        },
      }),
    }}
    onPress={onPress}
  >
    <View
      style={{
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#16a34a',
        justifyContent: 'center', // Centering icon
        alignItems: 'center', // Centering icon
        borderWidth: 4,
        borderColor: '#f9fafb', // Matching background to make it pop
      }}
    >
      {children}
    </View>
  </TouchableOpacity>
);

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: Platform.OS === 'ios' ? 25 : 15,
          bottom: Platform.OS === 'android' ? 40 : 0,
          left: 15,
          right: 15,
          elevation: 8,
          backgroundColor: '#ffffff',
          borderRadius: 30,
          height: 60,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          borderTopWidth: 0,
          paddingBottom: 0,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: Platform.OS === 'ios' ? 15 : 0, marginTop: Platform.OS === 'android' ? 18 : 0 }}>
              <Home size={24} color={focused ? "#16a34a" : "#9ca3af"} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Category"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: Platform.OS === 'ios' ? 15 : 0, marginTop: Platform.OS === 'android' ? 18 : 0 }}>
              <User size={24} color={focused ? "#16a34a" : "#9ca3af"} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <ShoppingCart size={28} color="#ffffff" />
          ),
          tabBarButton: (props) => (
            <CustomTabBarButton {...props} />
          )
        }}
      />
      <Tab.Screen
        name="Favorite"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: Platform.OS === 'ios' ? 15 : 0, marginTop: Platform.OS === 'android' ? 18 : 0 }}>
              <Heart size={24} color={focused ? "#16a34a" : "#9ca3af"} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: Platform.OS === 'ios' ? 15 : 0, marginTop: Platform.OS === 'android' ? 18 : 0 }}>
              <User size={24} color={focused ? "#16a34a" : "#9ca3af"} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
