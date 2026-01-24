import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfileScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-white items-center justify-center">
      <Text className="text-xl font-bold">User Profile</Text>
      <Text className="text-gray-500 mt-2">Login to manage your account</Text>
    </SafeAreaView>
  );
};

export default ProfileScreen;
