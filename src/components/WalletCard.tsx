import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = screenWidth - 48; // margin 24px on each side

interface WalletData {
  walletId: string;
  balance: number;
  currency: string;
  change24h: number;
  changePercentage: number;
  gradientColors: string[];
}

interface SingleWalletCardProps {
  wallet: WalletData;
}

function SingleWalletCard({ wallet }: SingleWalletCardProps) {
  const isPositive = wallet.change24h >= 0;

  return (
    <View style={{ width: cardWidth, marginHorizontal: 12 }}>
      <LinearGradient
        colors={wallet.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="p-10 rounded-2xl"
      >
        {/* Top Row */}
        <View className="flex-row items-start justify-between mb-6">
          <Text className="text-sm text-white opacity-80">
            Wallet ID: {wallet.walletId}
          </Text>
          <View className="flex-row items-center">
            <Text className="mr-1 text-sm text-white">{wallet.currency}</Text>
            <View className="w-0 h-0 border-t-4 border-l-4 border-r-4 border-l-transparent border-r-transparent border-t-white opacity-80" />
          </View>
        </View>

        {/* Balance */}
        <View className="mb-4">
          <View className="flex-row items-center mb-2">
            <Text className="text-4xl font-bold text-white">
              ${wallet.balance.toFixed(1)}
            </Text>
            <Text className="ml-2 text-xl text-white opacity-60">👁️</Text>
          </View>

          {/* 24h Change + Withdraw */}
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="mb-1 text-sm text-white opacity-80">Last 24 hours</Text>
              <Text
                className={`text-sm font-medium ${
                  isPositive ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {isPositive ? '📈' : '📉'} {isPositive ? '+' : ''}
                {wallet.change24h.toFixed(2)} ({isPositive ? '+' : ''}
                {wallet.changePercentage.toFixed(0)}%)
              </Text>
            </View>

            <TouchableOpacity className="px-6 py-2 bg-black rounded-full">
              <Text className="font-medium text-white">Withdraw</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

export default function WalletCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<WalletData>>(null);

  const wallets: WalletData[] = [
    {
      walletId: '12832U',
      balance: 0.0,
      currency: 'USD',
      change24h: 0.0,
      changePercentage: 0,
      gradientColors: ['#8B5CF6', '#7C3AED', '#6D28D9'],
    },
    {
      walletId: '45921E',
      balance: 1250.75,
      currency: 'EUR',
      change24h: 45.32,
      changePercentage: 3.7,
      gradientColors: ['#059669', '#047857', '#065F46'],
    },
    {
      walletId: '78456B',
      balance: 8945.2,
      currency: 'BTC',
      change24h: -125.5,
      changePercentage: -1.4,
      gradientColors: ['#DC2626', '#B91C1C', '#991B1B'],
    },
  ];

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <View className="mb-6">
      <FlatList
        ref={flatListRef}
        data={wallets}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth + 24}
        decelerationRate="fast"
        pagingEnabled
        renderItem={({ item }) => <SingleWalletCard wallet={item} />}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
      />

      {/* Pagination Dots */}
      <View className="flex-row justify-center mt-4 space-x-2">
        {wallets.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() =>
              flatListRef.current?.scrollToIndex({ index, animated: true })
            }
            className={`w-2.5 h-2.5 mr-2 rounded-full ${
              index === currentIndex ? 'bg-white' : 'bg-gray-600'
            }`}
          />
        ))}
      </View>
    </View>
  );
}
