import React from 'react';
import { ScrollView, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import './global.css';

import Header from './src/components/Header';
import WalletCard from './src/components/WalletCard';
import QuickAccess from './src/components/QuickAccess';
import AccountsSection from './src/components/AccountsSection';
import BottomNavigation from './src/components/BottomNavigation';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView className="flex-1 bg-black">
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
        
        <BottomNavigation />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}