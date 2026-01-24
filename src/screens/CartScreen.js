import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CartScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-white items-center justify-center">
      <Text className="text-xl font-bold">Your Cart is Empty</Text>
      <Text className="text-gray-500 mt-2">Add some items to start shopping!</Text>
    </SafeAreaView>
  );
};

export default CartScreen;
