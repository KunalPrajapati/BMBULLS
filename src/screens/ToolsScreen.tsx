import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ToolsScreen() {
  const tools = [
    { id: 1, name: 'Economic Calendar', icon: '📅', description: 'Track important market events' },
    { id: 2, name: 'Market Analysis', icon: '📊', description: 'Advanced charting tools' },
    { id: 3, name: 'Risk Calculator', icon: '⚖️', description: 'Calculate position risks' },
    { id: 4, name: 'News Feed', icon: '📰', description: 'Latest market news' },
    { id: 5, name: 'Signal Alerts', icon: '🔔', description: 'Trading signal notifications' },
    { id: 6, name: 'Portfolio Tracker', icon: '📈', description: 'Track your investments' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <View className="py-6">
          <Text className="text-white text-2xl font-bold mb-2">Trading Tools</Text>
          <Text className="text-gray-400 text-sm mb-8">Access professional trading tools and resources</Text>
        </View>

        <View className="space-y-4">
          {tools.map((tool) => (
            <TouchableOpacity
              key={tool.id}
              className="bg-gray-800 rounded-xl p-4 flex-row items-center"
            >
              <View className="w-12 h-12 bg-purple-600/20 rounded-full items-center justify-center mr-4">
                <Text className="text-2xl">{tool.icon}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-white text-lg font-semibold mb-1">{tool.name}</Text>
                <Text className="text-gray-400 text-sm">{tool.description}</Text>
              </View>
              <View className="w-6 h-6 items-center justify-center">
                <Text className="text-gray-400">›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View className="h-32" />
      </ScrollView>
    </SafeAreaView>
  );
}
