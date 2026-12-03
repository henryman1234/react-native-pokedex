import React, { useEffect } from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import ThemedText from "./ThemedText";
import { Colors } from "../constants/Colors";
import { useThemeColors } from "../hooks/useThemeColors";
import Row from "./Row";
import  Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

type Props = ViewProps &{
    name: string,
    value: number,
    color:string
}
export default function PokemonStat ({name, value, style, color,  ... rest}: Props) {
    const colors = useThemeColors()
    const sharedValue = useSharedValue(value)
    const barInnerStyle = useAnimatedStyle(() => {
        return {
            flex: sharedValue.value
        }
    })
    const barBackgroundStyle = useAnimatedStyle(() => {
        return {
            flex: 255 - sharedValue.value
        }
    })

    useEffect(() => {
        sharedValue.value = withSpring(value)
    }, [value])
    return (
        <Row gap={8}  style={[styles.root]} {...rest}>
            <View style={[styles.name, {borderColor: colors.grayLight}]}>
                <ThemedText variant="subtitle3"  style={{color: color}} >{name}</ThemedText>
            </View>

            <View style={styles.value}>
                <ThemedText>{value.toString().padStart(3, "0")}</ThemedText>
            </View>

            <View style={styles.bar}>
                <Animated.View style={[styles.barInner, { backgroundColor: color}, barInnerStyle]}/>
                <Animated.View style={[styles.barBackground, barBackgroundStyle, {backgroundColor: color }]}/>
            </View>

        </Row>
    )
}
const styles = StyleSheet.create({
    root: {
        
    },
    name: {
        width: 40,
        paddingRight: 8,
        borderStyle: "solid",
        borderRightWidth: 1
    },
    value: {
        width: 21
    },
    bar: {
        height: 4,
        flex: 1,
        overflow: "hidden",
        borderRadius: 20
    },
    barInner: {
        height: 4
    },
    barBackground: {
        opacity: 0.2
    }
})