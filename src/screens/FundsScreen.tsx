import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

export default function FundsScreen() {
  const [activeTab, setActiveTab] = React.useState('Deposit');

  const paymentMethods = [
    { name: 'Credit Card', icon: '💳', fee: '2.5%', time: 'Instant' },
    { name: 'Bank Transfer', icon: '🏦', fee: 'Free', time: '1-3 days' },
    { name: 'PayPal', icon: '🔷', fee: '3.0%', time: 'Instant' },
    { name: 'Crypto', icon: '₿', fee: '1.0%', time: '10-30 min' },
  ];

  const transactionHistory = [
    { type: 'Deposit', method: 'Credit Card', amount: '+$500.00', date: '2024-01-15', status: 'Completed' },
    { type: 'Withdrawal', method: 'Bank Transfer', amount: '-$200.00', date: '2024-01-12', status: 'Processing' },
    { type: 'Deposit', method: 'PayPal', amount: '+$1,000.00', date: '2024-01-10', status: 'Completed' },
    { type: 'Withdrawal', method: 'Credit Card', amount: '-$150.00', date: '2024-01-08', status: 'Completed' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 py-6">
          <Text className="text-white text-2xl font-bold mb-2">Funds Management</Text>
          <Text className="text-gray-400 text-sm">Deposit and withdraw funds securely</Text>
        </View>

        {/* Balance Overview */}
        <View className="mx-6 mb-6">
          <LinearGradient
            colors={['#1F2937', '#374151']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-2xl p-6"
          >
            <Text className="text-gray-300 text-sm mb-2">Available Balance</Text>
            <Text className="text-white text-3xl font-bold mb-4">$2,543.67</Text>
            <View className="flex-row space-x-4">
              <View className="flex-1">
                <Text className="text-gray-400 text-xs">Pending Deposits</Text>
                <Text className="text-green-400 font-medium">+$500.00</Text>
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-xs">Pending Withdrawals</Text>
                <Text className="text-yellow-400 font-medium">-$200.00</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Tab Selector */}
        <View className="px-6 mb-6">
          <View className="bg-gray-800 rounded-2xl p-2 flex-row">
            {['Deposit', 'Withdraw'].map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                className={`flex-1 py-3 rounded-xl ${activeTab === tab ? 'bg-purple-600' : ''}`}
              >
                <Text className={`text-center font-medium ${activeTab === tab ? 'text-white' : 'text-gray-400'}`}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Payment Methods */}
        <View className="px-6 mb-6">
          <Text className="text-white text-lg font-semibold mb-4">
            {activeTab === 'Deposit' ? 'Deposit Methods' : 'Withdrawal Methods'}
          </Text>
          <View className="space-y-3">
            {paymentMethods.map((method, index) => (
              <TouchableOpacity
                key={index}
                className="bg-gray-800 rounded-xl p-4 flex-row items-center"
              >
                <View className="w-12 h-12 bg-purple-600/20 rounded-full items-center justify-center mr-4">
                  <Text className="text-2xl">{method.icon}</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-white text-lg font-semibold">{method.name}</Text>
                  <View className="flex-row space-x-4 mt-1">
                    <Text className="text-gray-400 text-sm">Fee: {method.fee}</Text>
                    <Text className="text-gray-400 text-sm">Time: {method.time}</Text>
                  </View>
                </View>
                <View className="w-6 h-6 items-center justify-center">
                  <Text className="text-gray-400">›</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Transaction History */}
        <View className="px-6 mb-6">
          <Text className="text-white text-lg font-semibold mb-4">Recent Transactions</Text>
          <View className="bg-gray-800 rounded-2xl p-4">
            {transactionHistory.map((transaction, index) => (
              <View key={index} className="flex-row items-center justify-between py-3 border-b border-gray-700 last:border-b-0">
                <View className="flex-1">
                  <Text className="text-white font-medium">{transaction.type}</Text>
                  <Text className="text-gray-400 text-sm">{transaction.method} • {transaction.date}</Text>
                </View>
                <View className="items-end">
                  <Text className={`font-bold ${transaction.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {transaction.amount}
                  </Text>
                  <View className={`px-2 py-1 rounded-full ${
                    transaction.status === 'Completed' ? 'bg-green-600/20' :
                    transaction.status === 'Processing' ? 'bg-yellow-600/20' : 'bg-red-600/20'
                  }`}>
                    <Text className={`text-xs ${
                      transaction.status === 'Completed' ? 'text-green-400' :
                      transaction.status === 'Processing' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {transaction.status}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className="h-32" />
      </ScrollView>
    </SafeAreaView>
  );
}
