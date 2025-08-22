import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import GradientBg from '../components/GradientBg'
import Header from '../components/Header'

export default function ToolsScreen() {
  return (
    <GradientBg>
      <Header
        userName="Zee"
        userId="A232121u"
        isVerified={false}
      />
      <View className="flex-1 items-center justify-center px-6">
        <Text className='text-[#9070D1] text-2xl font-bold'>Coming Soon</Text>
      </View>
    </GradientBg>
  )
}

const styles = StyleSheet.create({})