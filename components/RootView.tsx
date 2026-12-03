import React, { useEffect } from "react";
import { View, ViewProps, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeColors } from "../hooks/useThemeColors";
import  Animated, { Easing, interpolateColor, ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

type Props = ViewProps &  {
    backgroudColor?: string
}


export default function RootView ({style,backgroudColor, ...rest}:Props) {
    const progress =  useSharedValue(0);
    const colors = useThemeColors()
    
    const animateStyle = useAnimatedStyle(() => {
        return {
            backgroundColor: interpolateColor(
                progress.value,
                [0, 1],
                [colors.tint,  backgroudColor ?? colors.tint]
            )
        }
    }, [backgroudColor])


    useEffect(() => {
        if (backgroudColor) {
            progress.value = 0,
            progress.value = withTiming(1, {
            duration: 700,
            easing: Easing.out(Easing.quad),
            reduceMotion: ReduceMotion.System
        })
        }
    }, [backgroudColor])
    
    if (!backgroudColor) {
        return (
            <SafeAreaView style={[rootStyle,{backgroundColor: colors.tint}, style ]} {...rest}/>
        )
    }

    return (
        <Animated.View  style={[animateStyle, {flex: 1}]}>
            <SafeAreaView style={[rootStyle, style ]} {...rest}/>
        </Animated.View>
    )

}

const rootStyle = {
    flex: 1,
    padding: 4
} satisfies ViewStyle