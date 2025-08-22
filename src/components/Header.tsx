import React from 'react';
import { View, Text, TouchableOpacity, Image, Clipboard, Alert } from 'react-native';

interface HeaderProps {
  userName: string;
  userId: string;
  isVerified: boolean;
}

export default function Header({ userName, userId, isVerified }: HeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-6 py-4">
      <View className="flex-row items-center">
        <View className="w-12 h-12 rounded-full bg-gray-600 mr-3 overflow-hidden">
          <Image source={require('../assets/images/profileImage.png')} className="w-full h-full" />
        </View>
        <View>
          <View className="flex-row items-center">
            <Text className="text-white text-lg font-semibold mr-2">{userName}</Text>
            {!isVerified && (
              <View style={{ backgroundColor: '#1F1400' }} className="px-2 py-1 rounded-2xl">
                <Text style={{ color: '#F7DA62' }} className="text-xs">Unverified</Text>
              </View>
            )}
          </View>
          <View className="flex-row items-center">
            <Text className="text-white text-sm mr-2">ID: {userId}</Text>
            <TouchableOpacity onPress={async () => {
              try {
                await Clipboard.setString(userId);
                Alert.alert('Success', 'User ID copied to clipboard!');
              } catch (error) {
                Alert.alert('Error', 'Failed to copy User ID');
              }
            }}>
              <Image source={require('../assets/images/copyIcon.png')} className="w-3 h-3" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      <TouchableOpacity className="w-10 h-10 bg-black border border-gray-700 rounded-full items-center justify-center">
        <Image source={require('../assets/images/SettingIcon.png')} className="w-5 h-5" />
      </TouchableOpacity>
    </View>
  );
}
