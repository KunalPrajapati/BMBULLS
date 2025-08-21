import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

export default function AccountsScreen() {
  const accountTypes = [
    {
      type: 'Demo Account',
      balance: '$10,000.00',
      description: 'Practice trading with virtual money',
      color: ['#4E3368', '#30124D'],
      features: ['Risk-free trading', 'Real market data', 'All trading tools']
    },
    {
      type: 'Live Account',
      balance: '$2,543.67',
      description: 'Trade with real money',
      color: ['#8B5CF6', '#6D28D9'],
      features: ['Real money trading', 'Withdrawals available', 'Full market access']
    }
  ];

  const accountHistory = [
    { action: 'Deposit', amount: '+$500.00', date: '2024-01-15', status: 'Completed' },
    { action: 'Trade Profit', amount: '+$43.67', date: '2024-01-14', status: 'Completed' },
    { action: 'Withdrawal', amount: '-$200.00', date: '2024-01-12', status: 'Processing' },
    { action: 'Trade Loss', amount: '-$28.33', date: '2024-01-11', status: 'Completed' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 py-6">
          <Text className="text-white text-2xl font-bold mb-2">My Accounts</Text>
          <Text className="text-gray-400 text-sm">Manage your trading accounts</Text>
        </View>

        {/* Account Cards */}
        <View className="px-6 mb-6">
          <Text className="text-white text-lg font-semibold mb-4">Active Accounts</Text>
          <View className="space-y-4">
            {accountTypes.map((account, index) => (
              <LinearGradient
                key={index}
                colors={account.color}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="rounded-2xl p-6"
              >
                <View className="flex-row justify-between items-start mb-4">
                  <View>
                    <Text className="text-white text-lg font-bold">{account.type}</Text>
                    <Text className="text-gray-200 text-sm">{account.description}</Text>
                  </View>
                  <View className="bg-white/20 px-3 py-1 rounded-full">
                    <Text className="text-white text-xs font-medium">Active</Text>
                  </View>
                </View>
                
                <Text className="text-white text-2xl font-bold mb-4">{account.balance}</Text>
                
                <View className="space-y-2 mb-4">
                  {account.features.map((feature, featureIndex) => (
                    <View key={featureIndex} className="flex-row items-center">
                      <Text className="text-green-400 mr-2">✓</Text>
                      <Text className="text-gray-200 text-sm">{feature}</Text>
                    </View>
                  ))}
                </View>
                
                <TouchableOpacity className="bg-white/20 rounded-xl py-3">
                  <Text className="text-white text-center font-medium">Manage Account</Text>
                </TouchableOpacity>
              </LinearGradient>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View className="px-6 mb-6">
          <Text className="text-white text-lg font-semibold mb-4">Recent Activity</Text>
          <View className="bg-gray-800 rounded-2xl p-4">
            {accountHistory.map((item, index) => (
              <View key={index} className="flex-row items-center justify-between py-3 border-b border-gray-700 last:border-b-0">
                <View className="flex-1">
                  <Text className="text-white font-medium">{item.action}</Text>
                  <Text className="text-gray-400 text-sm">{item.date}</Text>
                </View>
                <View className="items-end">
                  <Text className={`font-bold ${item.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {item.amount}
                  </Text>
                  <Text className="text-gray-400 text-sm">{item.status}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View className="px-6 mb-6">
          <View className="flex-row space-x-4">
            <TouchableOpacity className="bg-purple-600 rounded-xl py-4 flex-1">
              <Text className="text-white text-center font-medium">Add Funds</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-800 rounded-xl py-4 flex-1">
              <Text className="text-white text-center font-medium">Withdraw</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="h-32" />
      </ScrollView>
    </SafeAreaView>
  );
}
