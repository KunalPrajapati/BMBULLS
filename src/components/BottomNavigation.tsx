import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface NavItemProps {
  icon: any;
  title: string;
  isActive?: boolean;
  isCenter?: boolean;
  onPress?: () => void;
}

function NavItem({ icon, title, isActive = false, isCenter = false, onPress }: NavItemProps) {
  if (isCenter) {
    return (
      <TouchableOpacity
        onPress={onPress}
        className="items-center justify-center"
        style={{ marginTop: -40 }}
      >
        <View className="items-center justify-center relative mb-8 border-8 border-black rounded-full w-20 h-20">
          <View className="items-center justify-center bg-purple-600 rounded-full w-16 h-16">
            <Image source={icon} className="w-6 h-6" />
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      className="items-center justify-center flex-1"
    >
      <View className="items-center justify-center w-10 h-10">
        <Image source={icon} className={`w-5 h-5 ${isActive ? 'opacity-100' : 'opacity-60'}`} />
      </View>
      <Text className={`text-xs ${isActive ? 'text-white' : 'text-gray-400'}`}>
        {title}
      </Text>
      {isActive && (
        <View className="w-8 h-0.5 bg-purple-500 absolute -bottom-4 left-1/2 transform -translate-x-1/2" />
      )}
    </TouchableOpacity>
  );
}

export default function BottomNavigation() {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = React.useState('Home');

  const navItems = [
    { icon: require('../assets/images/homeIcon.png'), title: 'Home', screen: 'Home' },
    { icon: require('../assets/images/toolsIcon.png'), title: 'Tools', screen: 'Tools' },
    { icon: require('../assets/images/tradingIcon.png'), title: 'Trading', screen: 'Trading', isCenter: true },
    { icon: require('../assets/images/accountsIcon.png'), title: 'Accounts', screen: 'Accounts' },
    { icon: require('../assets/images/fundsIcon.png'), title: 'Funds', screen: 'Funds' },
  ];

  const handleNavigation = (screenName: string) => {
    setActiveTab(screenName);
    navigation.navigate(screenName as never);
  };

  return (
    <View className="absolute bottom-0 left-0 right-0 pb-8">
      <View className="mx-4">
        <View
          className="px-6 py-4 bg-black rounded-full shadow-2xl"
        >
          <View className="flex-row items-end justify-between">
            {navItems.map((item) => (
              <NavItem
                key={item.title}
                icon={item.icon}
                title={item.title}
                isActive={activeTab === item.title}
                isCenter={item.isCenter}
                onPress={() => handleNavigation(item.screen)}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
