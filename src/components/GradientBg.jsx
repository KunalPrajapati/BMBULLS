import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function GradientBg({ children }) {
    return (
        <LinearGradient
            colors={['#000000', '#000000', '#0A0A0A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ flex: 1 }}
        >
            <SafeAreaView className="flex-1">
                {children}
            </SafeAreaView>
        </LinearGradient>
    )
}