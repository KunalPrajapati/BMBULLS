import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Dimensions, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Carousel, {
  ICarouselInstance,
} from "react-native-reanimated-carousel";

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = screenWidth - 45;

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
    <View style={{ width: cardWidth,}}>
      <LinearGradient
        colors={wallet.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 5, borderRadius: 10 }}
      >
        {/* Top Row */}
        <View className="flex-row items-start justify-between mb-6 px-3">
          <Text className="text-sm text-white opacity-80">
            Wallet ID: {wallet.walletId}
          </Text>
          <View className="flex-row items-center">
            <Text className="mr-1 text-sm text-white">{wallet.currency}</Text>
            <View className="w-0 h-0 border-t-4 border-l-4 border-r-4 border-l-transparent border-r-transparent border-t-white opacity-80" />
          </View>
        </View>

        <View className="mb-4">
          <View className="flex-row items-center mb-2">
            <Text className="text-4xl font-bold text-white px-3">
              ${wallet.balance.toFixed(1)}
            </Text>
            <Image source={require('../assets/images/eyeClose.png')} className="ml-0 mt-3 text-xl text-white opacity-60" />
          </View>

          <View className="flex-row items-center justify-between px-3">
            <View>
              <Text className="mb-1 text-sm text-white opacity-80">Last 24 hours</Text>
              <View className="flex-row items-center gap-2">
              <Image source={require('../assets/images/greenUpArrow.png')} className="opacity-60" />
              <Text
                className="text-sm font-medium text-green-400"
              >
                {wallet.change24h.toFixed(2)} ({isPositive ? '+' : ''}
                {wallet.changePercentage.toFixed(0)}%)
              </Text>
              </View>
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
  const carouselRef = useRef<ICarouselInstance>(null);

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
      gradientColors: ['#8B5CF6', '#7C3AED', '#6D28D9'],
    },
    {
      walletId: '78456B',
      balance: 8945.2,
      currency: 'BTC',
      change24h: -125.5,
      changePercentage: -1.4,
      gradientColors: ['#8B5CF6', '#7C3AED', '#6D28D9'],
    },
  ];

  const renderItem = ({ item }: { item: WalletData }) => {
    return <SingleWalletCard wallet={item} />;
  };

  return (
    <View className="mb-6">
      <Carousel
        ref={carouselRef}
        data={wallets}
        renderItem={renderItem}
        width={cardWidth}
        height={200}
        onSnapToItem={(index) => setCurrentIndex(index)}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 50,
        }}
        pagingEnabled
        snapEnabled
        loop={false}
        autoPlay={false}
        autoPlayInterval={3000}
      />

      <View className="flex-row justify-center mt-[-30]">
        {wallets.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => carouselRef.current?.scrollTo({ index, animated: true })}
            className={`w-2.5 h-2.5 mr-2 rounded-full ${
              index === currentIndex ? 'bg-white' : 'bg-gray-600'
            }`}
          />
        ))}
      </View>
    </View>
  );
}
