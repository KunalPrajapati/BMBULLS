import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import QuickAccessButton from './QuickAccessButton';

export default function QuickAccess() {
  const quickAccessItems = [
    { icon: '🚀', title: 'Get Funded' },
    { icon: '💳', title: 'Deposits' },
    { icon: '🏛️', title: 'Withdrawals' },
    { icon: '💼', title: 'Accounts' },
    { icon: '➕', title: 'Add' },
  ];

  return (
    <View className="px-6 mb-8">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-xl font-semibold">Quick Access</Text>
        <TouchableOpacity>
          <Text className="text-purple-400 text-sm underline">Customize</Text>
        </TouchableOpacity>
      </View>
      
      <View className="flex-row justify-between">
        {quickAccessItems.map((item, index) => (
          <QuickAccessButton
            key={index}
            icon={item.icon}
            title={item.title}
            onPress={() => console.log(`${item.title} pressed`)}
          />
        ))}
      </View>
    </View>
  );
}
