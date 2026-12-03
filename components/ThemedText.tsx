import React from "react";
import { StyleSheet, Text, TextProps, ViewProps } from "react-native";
import { Colors } from "../constants/Colors";
import { useThemeColors } from "../hooks/useThemeColors";

const styles = StyleSheet.create({
    body3: {
        fontSize: 10,
        lineHeight: 16
    },
    caption: {
        fontSize: 8,
        lineHeight: 12
    },
    headline:  {
        fontSize: 24,
        fontWeight: "bold",
        lineHeight: 32
    },
    subtitle1: {
        fontSize: 14,
        fontWeight: "bold",
        lineHeight: 16
    },
    subtitle2: {
        fontSize: 12,
        fontWeight: "bold",
        lineHeight: 16
    },
    subtitle3: {
        fontSize: 10,
        fontWeight: "bold",
        lineHeight: 16
    }
})

type Props = TextProps & {
    color?: keyof typeof Colors["light"],
    variant?: keyof typeof styles,
}

const ThemedText = ({color, variant, style,  ...rest}: Props) => {
    const colors =  useThemeColors()
    return (
        <Text style={[{color: colors[color ?? "grayDark"]}, styles[variant ?? "body3"], style]} {...rest}/>
    )
}
export default ThemedText