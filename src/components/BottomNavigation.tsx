import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface NavItemProps {
  icon: string;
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
      >
        <View className="items-center justify-center mb-2 bg-purple-600 rounded-full w-14 h-14">
          <Text className="text-2xl text-white">{icon}</Text>
        </View>
        <Text className="text-xs font-medium text-white">{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity 
      onPress={onPress}
      className="items-center justify-center flex-1"
    >
      <View className="items-center justify-center w-10 h-10 mb-2">
        <Text className={`text-xl ${isActive ? 'text-white' : 'text-gray-500'}`}>{icon}</Text>
      </View>
      <Text className={`text-xs ${isActive ? 'text-white' : 'text-gray-500'}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export default function BottomNavigation() {
  const [activeTab, setActiveTab] = React.useState('Home');

  const navItems = [
    { icon: '⬜', title: 'Home' },
    { icon: '🌐', title: 'Tools' },
    { icon: '📊', title: 'Trading', isCenter: true },
    { icon: '💼', title: 'Accounts' },
    { icon: '💳', title: 'Funds' },
  ];

  return (
    <View className="absolute bottom-0 left-0 right-0 pb-8">
      <View className="mx-4 mb-4">
        <View className="px-6 py-4 bg-gray-900 rounded-full shadow-2xl">
          <View className="flex-row items-end justify-between">
            {navItems.map((item) => (
              <NavItem
                key={item.title}
                icon={item.icon}
                title={item.title}
                isActive={activeTab === item.title}
                isCenter={item.isCenter}
                onPress={() => setActiveTab(item.title)}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
