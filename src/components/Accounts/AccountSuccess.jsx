import React from 'react';
import { View, Text, TouchableOpacity, Modal, Image } from 'react-native';

export default function AccountSuccess({ visible, onAccountDetails, onDashboard }) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
    >
      <View className="flex-1 bg-black">
        <View className="flex-1 justify-center items-center px-6">
          <Image
            source={require('../../assets/images/accountSuccess.png')}
            className="w-26 h-26"
          />
          <Text className="text-white text-xl text-center mb-2">
            Access granted. Let's build your edge.
          </Text>
        </View>

        <View className="px-6 pb-10">

          <TouchableOpacity 
            onPress={onAccountDetails}
            className="bg-purple-600 rounded-lg py-4 mb-4"
          >
            <Text className="text-white text-center text-lg font-bold">
              Account Details
            </Text>
          </TouchableOpacity>
          
          {/* Dashboard Link */}
          <TouchableOpacity onPress={onDashboard}>
            <Text className="text-white text-center text-lg underline">
              Dashboard
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}