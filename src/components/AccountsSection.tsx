import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ScallopedIcon from './ScallopedIcon';

export default function AccountsSection() {
  return (
    <View className="px-6 mb-32">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-xl font-semibold">Accounts</Text>
        <TouchableOpacity>
          <Text className="text-purple-400 text-sm underline">Create a new account</Text>
        </TouchableOpacity>
      </View>
      
      <View className="border border-gray-700 border-dashed rounded-lg p-8 mb-6">
        <Text className="text-gray-400 text-center text-lg font-medium mb-2">
          No Active accounts
        </Text>
        <Text className="text-gray-500 text-center text-sm">
          Create a new account or unarchive
        </Text>
      </View>
      
      <View className="flex-row space-x-6">
        <View className="flex-1">
          <LinearGradient
            colors={['#4E3368', '#30124D']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-2xl p-5 mb-3"
          >
            <Text className="text-gray-300 text-xs mb-2">*For Pro Traders</Text>
            <Text className="text-white text-lg font-semibold mb-1">Create a new</Text>
            <Text className="text-white text-lg font-semibold mb-3">Live account</Text>
            <Text className="text-gray-300 text-sm mb-5">Deposit and trade profits</Text>
            
            <View className="flex-row justify-end">
              <ScallopedIcon size={50}>
                <Text className="text-white text-xl font-bold">⚡</Text>
              </ScallopedIcon>
            </View>
          </LinearGradient>
        </View>
        
        <View className="flex-1">
          <LinearGradient
            colors={['#4E3368', '#30124D']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-2xl p-5 mb-3"
          >
            <Text className="text-gray-300 text-xs mb-2">*For Beginners</Text>
            <Text className="text-white text-lg font-semibold mb-1">Start</Text>
            <Text className="text-white text-lg font-semibold mb-3">with Demo</Text>
            <Text className="text-gray-300 text-sm mb-5">Trade with virtual capital</Text>
            
            <View className="flex-row justify-end">
              <ScallopedIcon size={50}>
                <Text className="text-white text-xl font-bold">$</Text>
              </ScallopedIcon>
            </View>
          </LinearGradient>
        </View>
      </View>
    </View>
  );
}
