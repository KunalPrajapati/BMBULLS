import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../components/Header';
import WalletCard from '../components/WalletCard';
import QuickAccess from '../components/QuickAccess';
import AccountsSection from '../components/AccountsSection';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Header 
          userName="Zee"
          userId="A232121u"
          isVerified={false}
        />
        
        <WalletCard 
          walletId="12832U"
          balance={0.0}
          currency="USD"
          change24h={0.00}
          changePercentage={0}
        />
        
        <QuickAccess />
        
        <AccountsSection />
      </ScrollView>
    </SafeAreaView>
  );
}
