import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface AccountCardProps {
    header: string;
    title: string;
    subtitle: string;
    description: string;
    onPress?: () => void;
}

export default function AccountCard({ header, title, subtitle, description, onPress }: AccountCardProps) {
    return (
        <TouchableOpacity onPress={onPress} className="flex-1">
            <LinearGradient
                colors={['#4E3368', '#30124D']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ padding: 5, borderRadius: 10 }}
            >
                {/* Header */}
                <Text className="text-gray-300 text-xs mb-2">{header}</Text>

                {/* Title */}
                <Text className="text-white text-base font-semibold">{title}</Text>
                <Text className="text-white text-base font-semibold mb-3">{subtitle}</Text>

                {/* Description */}
                <Text className="text-gray-300 text-sm mb-5">{description}</Text>

                {/* Icon positioned in top right */}
                <View className="absolute top-0 right-1">
                    <Image
                        source={require('../assets/images/accountSectionIcon.png')}
                        className="w-16 h-16"
                    />
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
}