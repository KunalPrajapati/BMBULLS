import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ScallopedIcon from './ScallopedIcon';
import AccountCard from './AccountCard';

export default function AccountsSection() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  return (
    <View className="px-6 mb-32">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-xl font-semibold">Accounts</Text>
        <TouchableOpacity onPress={() => setIsModalVisible(true)}>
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
        <AccountCard
          header="*For Pro Traders"
          title="Create a new"
          subtitle="Live account"
          description="Deposit and trade profits"
          onPress={() => console.log('Pro Traders card pressed')}
        />

        <AccountCard
          header="*For Beginners"
          title="Start"
          subtitle="with Demo"
          description="Trade with virtual capital"
          onPress={() => console.log('Beginners card pressed')}
        />
      </View>
    </View>
  );
}
