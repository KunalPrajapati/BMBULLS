import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function CreateAccount2({ visible, onClose, onNext }) {
    const [selectedLeverage, setSelectedLeverage] = useState('1:10');
    const [selectedCurrency, setSelectedCurrency] = useState('USD');
    const [accountName, setAccountName] = useState('Standard');
    const [accountType, setAccountType] = useState('Standard');
    const [ibIdEnabled, setIbIdEnabled] = useState(false);

    const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
    const [showAccountTypeDropdown, setShowAccountTypeDropdown] = useState(false);

    const leverageOptions = ['1:10', '1:20', '1:50', '1:100', '1:500'];
    const currencyOptions = ['USD', 'EUR', 'GBP', 'JPY'];
    const accountTypeOptions = ['Standard', 'Premium', 'Basic'];

    const handleNextPress = () => {
        const accountData = {
            tradingPlatform: 'MT5',
            accountType: accountType,
            leverage: selectedLeverage,
            currency: selectedCurrency,
            password: '••••••••'
        };
        onNext && onNext(accountData);
    };

    const renderLeverageSelector = () => (
        <View className="mb-6">
            <Text className="text-gray-400 text-sm mb-3">LEVERAGE</Text>
            <View className="flex-row border border-gray-700 rounded-xl overflow-hidden">
                {leverageOptions.map((leverage) => {
                    const isActive = selectedLeverage === leverage;
                    return (
                        <TouchableOpacity
                            key={leverage}
                            onPress={() => setSelectedLeverage(leverage)}
                            className="flex-1 px-2"
                            activeOpacity={0.8}
                        >
                            {isActive ? (
                                <LinearGradient
                                    colors={['#4E3368', '#30124D']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 8, borderRadius: 10 }}
                                >
                                    <Text className="text-white text-sm font-medium pb-5">{leverage}</Text>
                                </LinearGradient>
                            ) : (
                                <View className="py-3 flex-1 items-center justify-center">
                                    <Text className="text-gray-400 text-sm font-medium py-2">{leverage}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );

    const renderDropdown = (label, value, options, onSelect, isOpen, setIsOpen) => (
        <View className="mb-6 relative">
            <Text className="text-gray-400 text-sm mb-3">{label}</Text>
            <TouchableOpacity
                className="border border-gray-700 rounded-xl px-4 py-4 flex-row justify-between items-center"
                onPress={() => setIsOpen(!isOpen)}
            >
                <Text className="text-white text-base">{value}</Text>
                <Text className={`text-gray-400 text-xl transform ${isOpen ? 'rotate-180' : ''}`}>⌄</Text>
            </TouchableOpacity>

            {isOpen && (
                <View className="absolute top-full left-0 right-0 z-10 bg-gray-800 border border-gray-700 rounded-xl mt-1 overflow-hidden">
                    {options.map((option) => (
                        <TouchableOpacity
                            key={option}
                            className="px-4 py-3 border-b border-gray-700 last:border-b-0"
                            onPress={() => {
                                onSelect(option);
                                setIsOpen(false);
                            }}
                        >
                            <Text className={`text-base ${option === value ? 'text-purple-400' : 'text-white'}`}>
                                {option}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );

    const renderTextInput = (label, value, onChangeText, placeholder) => (
        <View className="mb-6">
            <Text className="text-gray-400 text-sm mb-3">{label}</Text>
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor="#6B7280"
                className="border border-gray-700 rounded-xl px-4 py-4 text-white text-base"
            />
        </View>
    );

    const renderToggle = (label, enabled, onToggle) => (
        <View className="mb-8 flex-row justify-between items-center">
            <Text className="text-gray-400 text-sm">{label}</Text>
            <TouchableOpacity
                onPress={() => onToggle(!enabled)}
                className={`w-12 h-6 rounded-full ${enabled ? 'bg-purple-600' : 'bg-gray-600'} justify-center`}
            >
                <View className={`w-5 h-5 rounded-full bg-white ${enabled ? 'ml-6' : 'ml-1'}`} />
            </TouchableOpacity>
        </View>
    );

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <View className="flex-1 bg-black/50 justify-end">
                <View className="bg-black rounded-t-3xl px-5 pb-10 min-h-[85vh]">
                    <View className="w-12 h-1.5 bg-purple-600 rounded-full self-center my-3" />

                    <View className="flex-row items-center justify-between mb-6">
                        <TouchableOpacity onPress={onClose}>
                            <Text className="text-white text-2xl">←</Text>
                        </TouchableOpacity>
                        <Text className="text-white text-lg font-semibold">Create Account</Text>
                        <View style={{ width: 20 }} />
                    </View>

                    <Text className="text-white text-xl font-semibold mb-6">Account Settings</Text>

                    {renderLeverageSelector()}

                    {renderDropdown(
                        "CURRENCY",
                        selectedCurrency,
                        currencyOptions,
                        setSelectedCurrency,
                        showCurrencyDropdown,
                        setShowCurrencyDropdown
                    )}

                    {renderTextInput("CHOOSE ACCOUNT NAME", accountName, setAccountName, "Enter account name")}

                    {renderDropdown(
                        "ACCOUNT TYPE",
                        accountType,
                        accountTypeOptions,
                        setAccountType,
                        showAccountTypeDropdown,
                        setShowAccountTypeDropdown
                    )}

                    {renderToggle("IB ID (Optional)", ibIdEnabled, setIbIdEnabled)}

                    <TouchableOpacity
                        activeOpacity={0.8}
                        className="bg-purple-600 rounded-xl py-4 mt-4"
                        onPress={handleNextPress}
                    >
                        <Text className="text-white text-center text-lg font-semibold">Next</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}