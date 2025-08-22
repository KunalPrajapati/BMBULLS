import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Header from '../components/Header';
import FundsCard from '../components/FundsCard';
import GradientBg from '../components/GradientBg';

export default function FundsScreen() {
  const fundsCards = [
    {
      icon: require('../assets/images/depositIcon.png'),
      title: 'Deposit',
      description: 'Min Deposit is $10.',
      onPress: () => console.log('Deposit pressed')
    },
    {
      icon: require('../assets/images/widthdrawIcon.png'),
      title: 'Withdraw',
      description: 'Max withdrawal is $1M.',
      onPress: () => console.log('Withdraw pressed')
    },
    {
      icon: require('../assets/images/transferIcon.png'),
      title: 'Transfer',
      description: 'Funds Limit: Unlimited',
      onPress: () => console.log('Transfer pressed')
    },
    {
      icon: require('../assets/images/transactionIcon.png'),
      title: 'Transactions',
      description: 'Recent Transactions',
      onPress: () => console.log('Transactions pressed')
    }
  ];

  return (
    <GradientBg>
      <Header
        userName="Zee"
        userId="A232121u"
        isVerified={false}
      />

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Text className="text-white text-2xl font-bold mb-6 mt-4">
          Funds Overview
        </Text>

        <View className="flex-row flex-wrap justify-between">
          {fundsCards.map((card, index) => (
            <View key={index} className="w-[50%]">
              <FundsCard
                icon={card.icon}
                title={card.title}
                description={card.description}
                onPress={card.onPress}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </GradientBg>
  );
}
