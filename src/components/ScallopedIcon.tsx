import React from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface ScallopedIconProps {
  children: React.ReactNode;
  size?: number;
}

export default function ScallopedIcon({ children, size = 48 }: ScallopedIconProps) {
  return (
    <View className="relative items-center justify-center" style={{ width: size, height: size }}>
      {/* Main scalloped shape */}
      <LinearGradient
        colors={['#8B5CF6', '#6D28D9']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
        }}
      >
        {/* Creating scalloped edges with circular cutouts */}
        <View className="w-full h-full relative">
          {/* Top scallops */}
          <View 
            className="absolute bg-black rounded-full" 
            style={{ 
              width: size * 0.2, 
              height: size * 0.2, 
              top: -size * 0.1, 
              left: size * 0.2 
            }} 
          />
          <View 
            className="absolute bg-black rounded-full" 
            style={{ 
              width: size * 0.2, 
              height: size * 0.2, 
              top: -size * 0.1, 
              right: size * 0.2 
            }} 
          />
          
          {/* Side scallops */}
          <View 
            className="absolute bg-black rounded-full" 
            style={{ 
              width: size * 0.2, 
              height: size * 0.2, 
              left: -size * 0.1, 
              top: size * 0.2 
            }} 
          />
          <View 
            className="absolute bg-black rounded-full" 
            style={{ 
              width: size * 0.2, 
              height: size * 0.2, 
              right: -size * 0.1, 
              top: size * 0.2 
            }} 
          />
          <View 
            className="absolute bg-black rounded-full" 
            style={{ 
              width: size * 0.2, 
              height: size * 0.2, 
              left: -size * 0.1, 
              bottom: size * 0.2 
            }} 
          />
          <View 
            className="absolute bg-black rounded-full" 
            style={{ 
              width: size * 0.2, 
              height: size * 0.2, 
              right: -size * 0.1, 
              bottom: size * 0.2 
            }} 
          />
          
          {/* Bottom scallops */}
          <View 
            className="absolute bg-black rounded-full" 
            style={{ 
              width: size * 0.2, 
              height: size * 0.2, 
              bottom: -size * 0.1, 
              left: size * 0.2 
            }} 
          />
          <View 
            className="absolute bg-black rounded-full" 
            style={{ 
              width: size * 0.2, 
              height: size * 0.2, 
              bottom: -size * 0.1, 
              right: size * 0.2 
            }} 
          />
        </View>
      </LinearGradient>
      
      {/* Content overlay */}
      <View className="absolute items-center justify-center w-full h-full">
        {children}
      </View>
    </View>
  );
}
