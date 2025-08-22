import React from 'react';
import { View, Text, TouchableOpacity, Modal, Image } from 'react-native';

export default function CreateAccount3({ visible, onClose, onConfirm, accountData }) {
    const defaultAccountData = {
        tradingPlatform: 'MT5',
        accountType: 'Standard',
        leverage: '1:10',
        currency: 'USD',
        password: '••••••••'
    };

    const data = accountData || defaultAccountData;

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <View className="flex-1 bg-black/50 justify-end">
                <View className="bg-black rounded-t-3xl px-5 pb-10 min-h-[60vh]">
                    <View className="w-12 h-1.5 bg-purple-600 rounded-full self-center my-3" />

                        <Text className="text-white text-lg font-semibold text-center py-3">Create Account</Text>

                    <View className="items-center mb-8">
                        <Image
                            source={require('../../assets/images/createAcc3.png')}
                            className="w-20 h-20"
                        />
                    </View>

                    <View className="space-y-4 mb-8">
                        <View className="flex-row justify-between items-center py-3">
                            <Text className="text-gray-400 text-base">Trading Platform</Text>
                            <Text className="text-white text-base font-medium">{data.tradingPlatform}</Text>
                        </View>
                        
                        <View className="flex-row justify-between items-center py-3">
                            <Text className="text-gray-400 text-base">Account Type</Text>
                            <Text className="text-white text-base font-medium">{data.accountType}</Text>
                        </View>
                        
                        <View className="flex-row justify-between items-center py-3">
                            <Text className="text-gray-400 text-base">Leverage</Text>
                            <Text className="text-white text-base font-medium">{data.leverage}</Text>
                        </View>
                        
                        <View className="flex-row justify-between items-center py-3">
                            <Text className="text-gray-400 text-base">Currency</Text>
                            <Text className="text-white text-base font-medium">{data.currency}</Text>
                        </View>
                        
                        <View className="flex-row justify-between items-center py-3">
                            <Text className="text-gray-400 text-base">Password</Text>
                            <Text className="text-white text-base font-medium">{data.password}</Text>
                        </View>
                    </View>

                    {/* Buttons */}
                    <View className="space-y-4">
                        <TouchableOpacity
                            onPress={onConfirm}
                            activeOpacity={0.8}
                            className="bg-purple-600 rounded-xl py-4"
                        >
                            <Text className="text-white text-center text-lg font-semibold">Confirm</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity
                            onPress={onClose}
                            activeOpacity={0.8}
                            className="py-4"
                        >
                            <Text className="text-gray-400 text-center text-lg font-medium">Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}