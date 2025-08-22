import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';


export default function CreateAccount1({
    visible,
    onClose,
    initialAccountType,
    onNext
}) {
    const [accountType, setAccountType] = useState(initialAccountType);
    const [platform, setPlatform] = useState('MetaTrader 5');
    const [selectedAccount, setSelectedAccount] = useState('Standard');

    const accountOptions = [
        {
            id: 'basic',
            name: 'Basic',
            platform: 'MetaTrader 5',
            spread: '0.2',
            commission: '2%',
            minDeposit: '$10',
            recommended: false
        },
        {
            id: 'standard',
            name: 'Standard',
            platform: 'MetaTrader 5',
            spread: '0.2',
            commission: '2%',
            minDeposit: '$100',
            recommended: true
        },
        {
            id: 'premium',
            name: 'Premium',
            platform: 'MetaTrader 5',
            spread: '0.1',
            commission: '1.5%',
            minDeposit: '$500',
            recommended: false
        }
    ];

    const renderSelector = (label, options, selected, onSelect) => (
        <View className="mb-6">
            <Text className="text-gray-400 text-sm mb-2">{label}</Text>
            <View className="flex-row border border-gray-700 rounded-xl overflow-hidden">
                {options.map((opt) => {
                    const isActive = selected === opt;
                    return (
                        <TouchableOpacity
                            key={opt}
                            onPress={() => onSelect(opt)}
                            className='flex-1'
                            activeOpacity={0.8}
                        >
                            {isActive ? (
                                <LinearGradient
                                    colors={['#4E3368', '#30124D']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={{ alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 8, borderRadius: 10 }}
                                >
                                    <Text className="text-white text-sm font-medium pb-5 pr-2">{opt}</Text>
                                </LinearGradient>
                            ) : (
                                <View className="py-3 flex-1 items-center justify-center">
                                    <Text className="text-gray-400 text-sm font-medium py-2">{opt}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );

    const handleNextPress = () => {
        onNext && onNext();
    };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <View className="flex-1 bg-black/50 justify-end">
                <View className="bg-black rounded-t-3xl px-5 pb-10 min-h-[75vh]">

                    <View className="w-12 h-1.5 bg-purple-600 rounded-full self-center my-3" />

                    <View className="flex-row items-center justify-between mb-6">
                        <TouchableOpacity onPress={onClose}>
                            <Text className="text-white text-2xl">←</Text>
                        </TouchableOpacity>
                        <Text className="text-white text-lg font-semibold">Create Account</Text>
                        <View style={{ width: 20 }} />
                    </View>

                    {renderSelector("ACCOUNT TYPE", ['Live Account', 'Demo Account'], accountType, setAccountType)}

                    {renderSelector("PLATFORM", ['MetaTrader 5', 'MetaTrader 3'], platform, setPlatform)}

                    <View className="mb-8">
                        <Text className="text-gray-400 text-sm mb-2">CHOOSE ACCOUNT</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row space-x-4 mt-3">
                            {accountOptions.map((option, index) => {
                                const isSelected = selectedAccount === option.name;
                                return (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => setSelectedAccount(option.name)}
                                        className={`w-52 rounded-2xl p-4 ml-8 ${isSelected ? 'border-2 border-[#6B3DC8]' : 'border border-gray-700'
                                            } bg-black`}
                                    >
                                        {option.recommended && (
                                            <View className="bg-[#6B3DC8] rounded-t-lg -mt-4 -mx-4 mb-3 py-1">
                                                <Text className="text-white text-xs text-center font-medium">Recommended</Text>
                                            </View>
                                        )}

                                        <View className='rounded-2xl bg-black'>
                                            <Text className="text-white text-sm font-semibold mb-1">{option.name}</Text>
                                            <Text className="text-gray-400 text-xs mb-2">*For Traditional Traders</Text>

                                            <Text className="text-gray-400 text-xs">Spread pips {option.spread}</Text>
                                            <Text className="text-gray-400 text-xs">Commission {option.commission}</Text>
                                            <Text className="text-gray-400 text-xs mb-2">Min Deposit</Text>
                                            <Text className="text-white text-base font-bold">{option.minDeposit}</Text>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </View>

                    <TouchableOpacity activeOpacity={0.8} onPress={handleNextPress}>
                        <Text className="text-white text-center rounded-xl bg-[#7E59CA] py-3 text-lg font-semibold">Next</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}


























// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';


// export default function CreateAccount1({
//     visible,
//     onClose,
//     initialAccountType
// }) {
//     const [accountType, setAccountType] = useState(initialAccountType);
//     const [platform, setPlatform] = useState('MetaTrader 5');
//     const [selectedAccount, setSelectedAccount] = useState('Standard');

//     const accountOptions = [
//         {
//             id: 'basic',
//             name: 'Basic',
//             platform: 'MetaTrader 5',
//             spread: '0.2',
//             commission: '2%',
//             minDeposit: '$10',
//             recommended: false
//         },
//         {
//             id: 'standard',
//             name: 'Standard',
//             platform: 'MetaTrader 5',
//             spread: '0.2',
//             commission: '2%',
//             minDeposit: '$100',
//             recommended: true
//         },
//         {
//             id: 'premium',
//             name: 'Premium',
//             platform: 'MetaTrader 5',
//             spread: '0.1',
//             commission: '1.5%',
//             minDeposit: '$500',
//             recommended: false
//         }
//     ];

//     const renderSelector = (label, options, selected, onSelect) => (
//         <View className="mb-6">
//             <Text className="text-gray-400 text-sm mb-2">{label}</Text>
//             <View className="flex-row border border-gray-700 rounded-xl overflow-hidden">
//                 {options.map((opt) => {
//                     const isActive = selected === opt;
//                     return (
//                         <TouchableOpacity
//                             key={opt}
//                             onPress={() => onSelect(opt)}
//                             className='flex-1'
//                             activeOpacity={0.8}
//                         >
//                             {isActive ? (
//                                 <LinearGradient
//                                     colors={['#4E3368', '#30124D']}
//                                     start={{ x: 0, y: 0 }}
//                                     end={{ x: 1, y: 1 }}
//                                     style={{ alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 8, borderRadius: 10 }}
//                                 >
//                                     <Text className="text-white text-sm font-medium pb-5 pr-2">{opt}</Text>
//                                 </LinearGradient>
//                             ) : (
//                                 <View className="py-3 flex-1 items-center justify-center">
//                                     <Text className="text-gray-400 text-sm font-medium py-2">{opt}</Text>
//                                 </View>
//                             )}
//                         </TouchableOpacity>
//                     );
//                 })}
//             </View>
//         </View>
//     );

//     return (
//         <Modal
//             visible={visible}
//             transparent={true}
//             animationType="slide"
//             onRequestClose={onClose}
//         >
//             <View className="flex-1 bg-black/50 justify-end">
//                 <View className="bg-black rounded-t-3xl px-5 pb-10 min-h-[75vh]">

//                     <View className="w-12 h-1.5 bg-purple-600 rounded-full self-center my-3" />

//                     <View className="flex-row items-center justify-between mb-6">
//                         <TouchableOpacity onPress={onClose}>
//                             <Text className="text-white text-2xl">←</Text>
//                         </TouchableOpacity>
//                         <Text className="text-white text-lg font-semibold">Create Account</Text>
//                         <View style={{ width: 20 }} />
//                     </View>

//                     {renderSelector("ACCOUNT TYPE", ['Live Account', 'Demo Account'], accountType, setAccountType)}

//                     {renderSelector("PLATFORM", ['MetaTrader 5', 'MetaTrader 3'], platform, setPlatform)}

//                     <View className="mb-8">
//                         <Text className="text-gray-400 text-sm mb-2">CHOOSE ACCOUNT</Text>
//                         <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row space-x-4 mt-3">
//                             {accountOptions.map((option, index) => {
//                                 const isSelected = selectedAccount === option.name;
//                                 return (
//                                     <TouchableOpacity
//                                         key={index}
//                                         onPress={() => setSelectedAccount(option.name)}
//                                         className={`w-52 rounded-2xl p-4 ml-8 ${isSelected ? 'border-2 border-[#6B3DC8]' : 'border border-gray-700'
//                                             } bg-black`}
//                                     >
//                                         {option.recommended && (
//                                             <View className="bg-[#6B3DC8] rounded-t-lg -mt-4 -mx-4 mb-3 py-1">
//                                                 <Text className="text-white text-xs text-center font-medium">Recommended</Text>
//                                             </View>
//                                         )}

//                                         <View className='rounded-2xl bg-black'>
//                                             <Text className="text-white text-sm font-semibold mb-1">{option.name}</Text>
//                                             <Text className="text-gray-400 text-xs mb-2">*For Traditional Traders</Text>

//                                             <Text className="text-gray-400 text-xs">Spread pips {option.spread}</Text>
//                                             <Text className="text-gray-400 text-xs">Commission {option.commission}</Text>
//                                             <Text className="text-gray-400 text-xs mb-2">Min Deposit</Text>
//                                             <Text className="text-white text-base font-bold">{option.minDeposit}</Text>
//                                         </View>
//                                     </TouchableOpacity>
//                                 );
//                             })}
//                         </ScrollView>
//                     </View>

//                     <TouchableOpacity activeOpacity={0.8}>
//                         <Text className="text-white text-center rounded-xl bg-[#7E59CA] py-3 text-lg font-semibold">Next</Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </Modal>
//     );
// }
