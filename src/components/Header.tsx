import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface HeaderProps {
  userName: string;
  userId: string;
  isVerified: boolean;
  avatarUrl?: string;
}

export default function Header({ userName, userId, isVerified, avatarUrl }: HeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-6 py-4">
      <View className="flex-row items-center">
        <View className="w-12 h-12 rounded-full bg-gray-600 mr-3 overflow-hidden">
          {avatarUrl ? (
            <Image source={{ uri: avatarUrl }} className="w-full h-full" />
          ) : (
            <View className="w-full h-full bg-gray-600 rounded-full items-center justify-center">
              <Text className="text-white text-lg font-bold">{userName.charAt(0)}</Text>
            </View>
          )}
        </View>
        <View>
          <View className="flex-row items-center">
            <Text className="text-white text-lg font-semibold mr-2">{userName}</Text>
            {!isVerified && (
              <View className="bg-yellow-600 px-2 py-1 rounded">
                <Text className="text-white text-xs">Unverified</Text>
              </View>
            )}
          </View>
          <Text className="text-gray-400 text-sm">ID: {userId}</Text>
        </View>
      </View>
      
      <TouchableOpacity className="w-10 h-10 bg-gray-800 rounded-full items-center justify-center">
        <Text className="text-white text-lg">⚙️</Text>
      </TouchableOpacity>
    </View>
  );
}
