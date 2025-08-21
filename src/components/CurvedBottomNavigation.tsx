import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CurvedBottomBar } from 'react-native-curved-bottom-bar';

interface TabButtonProps {
  routeName: string;
  selectedTab: string;
  navigate: (routeName: string) => void;
}

const TabButton: React.FC<TabButtonProps> = ({ routeName, selectedTab, navigate }) => {
  const isActive = selectedTab === routeName;
  
  const getIcon = (route: string) => {
    switch (route) {
      case 'Home':
        return '⬜';
      case 'Tools':
        return '🌐';
      case 'Accounts':
        return '💼';
      case 'Funds':
        return '💳';
      default:
        return '⬜';
    }
  };

  return (
    <TouchableOpacity
      onPress={() => navigate(routeName)}
      className="items-center justify-center py-2 flex-1"
    >
      <View className="items-center justify-center mb-1">
        <Text className={`text-lg ${isActive ? 'text-white' : 'text-gray-500'}`}>
          {getIcon(routeName)}
        </Text>
      </View>
      <Text className={`text-xs ${isActive ? 'text-white' : 'text-gray-500'}`}>
        {routeName}
      </Text>
    </TouchableOpacity>
  );
};

interface CurvedBottomNavigationProps {
  onTabChange?: (tab: string) => void;
}

export default function CurvedBottomNavigation({ onTabChange }: CurvedBottomNavigationProps) {
  const [activeTab, setActiveTab] = React.useState('Home');

  const navigate = (routeName: string) => {
    setActiveTab(routeName);
    onTabChange?.(routeName);
  };

  return (
    <View className="absolute bottom-0 left-0 right-0">
      <CurvedBottomBar.Navigator
        type="DOWN"
        style={{ backgroundColor: '#1F2937' }}
        shadowStyle={{ elevation: 5 }}
        height={75}
        circleWidth={60}
        bgColor="#1F2937"
        borderTopLeftRight={true}
        renderCircle={() => (
          <TouchableOpacity
            className="items-center justify-center"
            onPress={() => navigate('Trading')}
          >
            <View className="bg-purple-600 rounded-full w-14 h-14 items-center justify-center shadow-lg">
              <Text className="text-white text-xl">📊</Text>
            </View>
          </TouchableOpacity>
        )}
      >
        <CurvedBottomBar.Screen
          name="Home"
          position="LEFT"
          component={() => <View />}
        />
        <CurvedBottomBar.Screen
          name="Tools"
          position="LEFT"
          component={() => <View />}
        />
        <CurvedBottomBar.Screen
          name="Trading"
          component={() => <View />}
        />
        <CurvedBottomBar.Screen
          name="Accounts"
          position="RIGHT"
          component={() => <View />}
        />
        <CurvedBottomBar.Screen
          name="Funds"
          position="RIGHT"
          component={() => <View />}
        />
      </CurvedBottomBar.Navigator>
      
      {/* Custom tab buttons overlay */}
      <View className="absolute bottom-0 left-0 right-0 h-20 flex-row items-end pb-3">
        <TabButton routeName="Home" selectedTab={activeTab} navigate={navigate} />
        <TabButton routeName="Tools" selectedTab={activeTab} navigate={navigate} />
        <View className="flex-1" /> {/* Space for center button */}
        <TabButton routeName="Accounts" selectedTab={activeTab} navigate={navigate} />
        <TabButton routeName="Funds" selectedTab={activeTab} navigate={navigate} />
      </View>
    </View>
  );
}
