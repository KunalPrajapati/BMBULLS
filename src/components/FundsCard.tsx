import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface FundsCardProps {
    icon: any;
    title: string;
    description: string;
    onPress?: () => void;
}

export default function FundsCard({ icon, title, description, onPress }: FundsCardProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="flex-1 bg-black borde border-gray-900 border-2 rounded-xl p-4 m-2 h-44"
        >
            <View className="items-center relative">
                <Image source={icon} className="w-20 h-20 absolute -right-4 -top-4" />

                <Text className="text-white text-lg font-semibold mb-2 text-center mt-16">
                    {title}
                </Text>

                <Text className="text-gray-400 text-sm text-center">
                    {description}
                </Text>
            </View>
        </TouchableOpacity>
    );
}
