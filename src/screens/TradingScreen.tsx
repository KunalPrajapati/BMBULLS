import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

export default function TradingScreen() {
  const tradingPairs = [
    { pair: 'EUR/USD', price: '1.0856', change: '+0.0012', percentage: '+0.11%', isPositive: true },
    { pair: 'GBP/USD', price: '1.2634', change: '-0.0023', percentage: '-0.18%', isPositive: false },
    { pair: 'USD/JPY', price: '148.92', change: '+0.45', percentage: '+0.30%', isPositive: true },
    { pair: 'AUD/USD', price: '0.6789', change: '-0.0034', percentage: '-0.50%', isPositive: false },
    { pair: 'USD/CAD', price: '1.3456', change: '+0.0067', percentage: '+0.50%', isPositive: true },
  ];

  const quickActions = [
    { name: 'Buy', color: 'bg-green-600', textColor: 'text-white' },
    { name: 'Sell', color: 'bg-red-600', textColor: 'text-white' },
    { name: 'Limit Order', color: 'bg-blue-600', textColor: 'text-white' },
    { name: 'Stop Loss', color: 'bg-orange-600', textColor: 'text-white' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 py-6">
          <Text className="text-white text-2xl font-bold mb-2">Trading Dashboard</Text>
          <Text className="text-gray-400 text-sm">Real-time market data and trading tools</Text>
        </View>

        {/* Portfolio Summary Card */}
        <View className="mx-6 mb-6">
          <LinearGradient
            colors={['#8B5CF6', '#7C3AED', '#6D28D9']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-2xl p-6"
          >
            <Text className="text-white text-sm opacity-80 mb-2">Portfolio Value</Text>
            <Text className="text-white text-3xl font-bold mb-2">$12,543.67</Text>
            <View className="flex-row items-center">
              <Text className="text-green-400 text-sm font-medium">+$234.56 (+1.91%)</Text>
              <Text className="text-white text-sm opacity-60 ml-2">Today</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Quick Actions */}
        <View className="px-6 mb-6">
          <Text className="text-white text-lg font-semibold mb-4">Quick Actions</Text>
          <View className="flex-row space-x-3">
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                className={`${action.color} rounded-xl px-4 py-3 flex-1`}
              >
                <Text className={`${action.textColor} text-center font-medium`}>{action.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Market Watch */}
        <View className="px-6 mb-6">
          <Text className="text-white text-lg font-semibold mb-4">Market Watch</Text>
          <View className="space-y-3">
            {tradingPairs.map((item, index) => (
              <TouchableOpacity
                key={index}
                className="bg-gray-800 rounded-xl p-4 flex-row items-center justify-between"
              >
                <View>
                  <Text className="text-white text-lg font-semibold">{item.pair}</Text>
                  <Text className="text-gray-400 text-sm">Forex</Text>
                </View>
                <View className="items-end">
                  <Text className="text-white text-lg font-bold">{item.price}</Text>
                  <View className="flex-row items-center">
                    <Text className={`text-sm font-medium ${item.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {item.change}
                    </Text>
                    <Text className={`text-sm font-medium ml-2 ${item.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {item.percentage}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="h-32" />
      </ScrollView>
    </SafeAreaView>
  );
}
