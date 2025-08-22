import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Image } from 'react-native';
import GradientBg from '../GradientBg';
import LinearGradient from 'react-native-linear-gradient';
import CreateAccount3 from './CreateAccount3'; // Import the CreateAccount3 component

export default function AccountDetailsModal({ visible, onClose, onDeposit, onDashboard, accountData }) {
    const [showCreateAccount3, setShowCreateAccount3] = useState(false);

    const defaultCredentials = {
        mtLogin: 'e12231A',
        password: '!23dwdwax@',
        serverName: '!23dwdwax@',
        accountId: 'Q21387313e',
        tradingPlatform: 'MT5'
    };

    const credentials = defaultCredentials;

    const handleDepositClick = () => {
        setShowCreateAccount3(true);
    };

    const handleCreateAccount3Close = () => {
        setShowCreateAccount3(false);
    };

    const handleCreateAccount3Confirm = () => {
        setShowCreateAccount3(false);
        if (onDeposit) {
            onDeposit();
        }
    };

    const renderCredentialRow = (label, value) => (
        <View className="flex-row justify-between items-center py-4 border-b border-gray-700">
            <Text className="text-gray-400 text-base">{label}</Text>
            <View className="flex-row items-center">
                <Text className="text-white text-base font-medium mr-3">{value}</Text>
                <TouchableOpacity>
                    <Image
                        source={require('../../assets/images/copyIcon.png')}
                        className="w-5 h-5"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <>
            <GradientBg>
                <Modal
                    visible={visible}
                    transparent={false}
                    animationType="slide"
                >
                    <LinearGradient
                        colors={['#0A0A0A', '#0A0A0A', '#0A0A0A']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        style={{ flex: 1 }}
                    >
                        <View className="flex-1 mt-20">
                            <View className="flex-row items-center justify-between px-6 pt-10 pb-6">
                                <TouchableOpacity onPress={onClose}>
                                    <Text className="text-white text-2xl">✕</Text>
                                </TouchableOpacity>
                            </View>

                            <View className="flex-1 px-6">
                                <View className="flex-col gap-5 items-center mb-14">
                                    <Image
                                        source={require('../../assets/images/accountDetailIcon.png')}
                                        className="w-20 h-20"
                                    />
                                    <Text className="text-gray-400 text-center text-base">
                                        Login these credentials in MT5 Platform
                                    </Text>
                                </View>

                                <View className="bg-black border border-gray-700 rounded-2xl p-6 mb-24">
                                    {renderCredentialRow('MT5 Login', credentials.mtLogin)}
                                    {renderCredentialRow('Password', credentials.password)}
                                    {renderCredentialRow('Server Name', credentials.serverName)}
                                    {renderCredentialRow('Account ID', credentials.accountId)}
                                    <View className="flex-row justify-between items-center py-4">
                                        <Text className="text-gray-400 text-base">Trading Platform</Text>
                                        <View className="flex-row items-center">
                                            <Text className="text-white text-base font-medium mr-3">{credentials.tradingPlatform}</Text>
                                            <TouchableOpacity>
                                                <Image
                                                    source={require('../../assets/images/copyIcon.png')}
                                                    className="w-5 h-5"
                                                />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </View>

                                <View className="flex-row items-start mb-8">
                                    <View className="w-4 h-4 bg-[#7E59CA] rounded-full items-center justify-center mr-3 mt-1">
                                        <Text className="text-white text-xs font-bold">i</Text>
                                    </View>
                                    <Text className="text-gray-400 text-[13px] pt-1 flex-1">
                                        To activate your account, you must deposit upto $100.
                                    </Text>
                                </View>

                                <View className="space-y-4">
                                    <TouchableOpacity
                                        onPress={handleDepositClick}
                                        activeOpacity={0.8}
                                        className="bg-[#7E59CA] rounded-xl py-4"
                                    >
                                        <Text className="text-white text-center text-lg font-semibold">Deposit</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={onDashboard}
                                        activeOpacity={0.8}
                                        className="py-4"
                                    >
                                        <Text className="text-gray-400 text-center text-lg font-medium">Dashboard</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>
                </Modal>
            </GradientBg>

            <CreateAccount3
                visible={showCreateAccount3}
                onClose={handleCreateAccount3Close}
                onConfirm={handleCreateAccount3Confirm}
                accountData={accountData}
            />
        </>
    );
}