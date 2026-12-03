import React from "react";
import { StyleSheet, View } from "react-native";
import { useThemeColors } from "../hooks/useThemeColors";

type Props = {
    checked: boolean
}

export default function Radio ({checked}:Props) {
    const colors = useThemeColors()
    return (
        <View style={[{borderColor: colors.tint}, styles.radio]} >
            {checked && <View style={[styles.radioInner, {backgroundColor: colors.tint}]}/>}
        </View>
    )
} 
const styles = StyleSheet.create({
    radio: {
        width: 14,
        height: 14,
        borderWidth: 1,
        borderStyle: "solid",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 32
    },
    radioInner: {
        width: 6,
        height: 6,
        borderRadius: 8
    }
})