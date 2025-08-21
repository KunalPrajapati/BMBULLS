import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface QuickAccessButtonProps {
  icon: string;
  title: string;
  onPress?: () => void;
}

export default function QuickAccessButton({ icon, title, onPress }: QuickAccessButtonProps) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="items-center"
    >
      <View className="w-16 h-16 bg-gray-800 rounded-full items-center justify-center mb-2">
        <Text className="text-2xl">{icon}</Text>
      </View>
      <Text className="text-white text-xs text-center">{title}</Text>
    </TouchableOpacity>
  );
}
