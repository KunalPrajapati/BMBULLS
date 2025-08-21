import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

interface TabButtonProps {
  icon: string;
  title: string;
  isActive: boolean;
  onPress: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon, title, isActive, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="items-center justify-center flex-1 py-2"
    >
      <View className="items-center justify-center mb-1">
        <Text className={`text-lg ${isActive ? 'text-white' : 'text-gray-500'}`}>
          {icon}
        </Text>
      </View>
      <Text className={`text-xs ${isActive ? 'text-white' : 'text-gray-500'}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

interface CustomCurvedBottomBarProps {
  onTabChange?: (tab: string) => void;
}

export default function CustomCurvedBottomBar({ onTabChange }: CustomCurvedBottomBarProps) {
  const [activeTab, setActiveTab] = React.useState('Home');

  const handleTabPress = (tabName: string) => {
    setActiveTab(tabName);
    onTabChange?.(tabName);
  };

  const tabData = [
    { name: 'Home', icon: '⬜' },
    { name: 'Tools', icon: '🌐' },
    { name: 'Accounts', icon: '💼' },
    { name: 'Funds', icon: '💳' },
  ];

  return (
    <View className="absolute bottom-0 left-0 right-0 pb-6">
      <View className="mx-4">
        {/* Custom curved background */}
        <View className="relative">
          <Svg height="75" width="100%" viewBox="0 0 375 75">
            <Defs>
              <SvgLinearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <Stop offset="0%" stopColor="#1F2937" />
                <Stop offset="100%" stopColor="#1F2937" />
              </SvgLinearGradient>
            </Defs>
            <Path
              d="M 20 25 
                 L 140 25 
                 Q 150 25 155 30
                 Q 160 35 160 40
                 Q 160 45 165 50
                 Q 170 55 175 55
                 Q 185 55 195 55
                 Q 200 55 205 50
                 Q 210 45 210 40
                 Q 210 35 215 30
                 Q 220 25 230 25
                 L 355 25
                 Q 365 25 365 35
                 L 365 65
                 Q 365 75 355 75
                 L 20 75
                 Q 10 75 10 65
                 L 10 35
                 Q 10 25 20 25 Z"
              fill="url(#bgGradient)"
            />
          </Svg>
          
          {/* Tab buttons container */}
          <View className="absolute inset-0 flex-row items-center px-4">
            {/* Left tabs */}
            <View className="flex-row flex-1">
              {tabData.slice(0, 2).map((tab) => (
                <TabButton
                  key={tab.name}
                  icon={tab.icon}
                  title={tab.name}
                  isActive={activeTab === tab.name}
                  onPress={() => handleTabPress(tab.name)}
                />
              ))}
            </View>
            
            {/* Center floating button */}
            <View className="items-center justify-center mx-4">
              <TouchableOpacity
                onPress={() => handleTabPress('Trading')}
                className="items-center justify-center"
              >
                <View className="bg-purple-600 rounded-full w-14 h-14 items-center justify-center shadow-lg -mt-4">
                  <Text className="text-white text-xl">📊</Text>
                </View>
                <Text className="text-white text-xs font-medium mt-1">Trading</Text>
              </TouchableOpacity>
            </View>
            
            {/* Right tabs */}
            <View className="flex-row flex-1">
              {tabData.slice(2, 4).map((tab) => (
                <TabButton
                  key={tab.name}
                  icon={tab.icon}
                  title={tab.name}
                  isActive={activeTab === tab.name}
                  onPress={() => handleTabPress(tab.name)}
                />
              ))}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
