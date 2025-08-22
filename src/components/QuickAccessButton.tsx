import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface QuickAccessButtonProps {
  imageSource: any;
  title: string;
  onPress?: () => void;
}

export default function QuickAccessButton({ imageSource, title, onPress }: QuickAccessButtonProps) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="items-center"
    >
      <View style={{ width: 64, height: 64, backgroundColor: 'rgba(44, 30, 57, 0.5)', borderRadius: 32 }} className="rounded-full items-center justify-center mb-2">
        <Image source={imageSource} className="w-6 h-6" />
      </View>
      <Text className="text-white text-xs text-center">{title}</Text>
    </TouchableOpacity>
  );
}
