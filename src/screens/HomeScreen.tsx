import React from 'react';
import { ScrollView } from 'react-native';
import Header from '../components/Header';
import WalletCard from '../components/WalletCard';
import QuickAccess from '../components/QuickAccess';
import AccountsSection from '../components/AccountsSection';
import GradientBg from '../components/GradientBg';

export default function HomeScreen() {
  return (
    <GradientBg>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Header
          userName="Zee"
          userId="A232121u"
          isVerified={false}
        />

        <WalletCard />

        <QuickAccess />

        <AccountsSection />
      </ScrollView>
    </GradientBg>
  );
}
